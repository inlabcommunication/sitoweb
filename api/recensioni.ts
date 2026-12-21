/**
 * Vercel Serverless Function: /api/recensioni (brief SEO 21/12, RV1-RV5, ok di Nicola)
 * Legge voto, numero e recensioni della scheda Google di InLab con la Places API (New).
 *
 * - La chiave sta SOLO nella variabile d'ambiente Vercel GOOGLE_PLACES_API_KEY (mai nel repo).
 * - Termini Google Maps Platform: i contenuti Places non si salvano (niente Firestore, niente HTML
 *   pre-generato). Solo una cache HTTP breve della CDN: al massimo una chiamata a Google all'ora.
 * - Se la chiave manca o Google non risponde: { ok: false } e il sito mostra solo il link alla scheda.
 */
import type { VercelRequest, VercelResponse } from "./_lib/types";
import { dailyCap, getAdminDb } from "./_lib/security";

const PLACE_ID = "ChIJteUHKTufnSQRhDWEjdzD-AE";
const FIELDS = "rating,userRatingCount,googleMapsUri,reviews";
const MAX_TEXT = 600;
/** Tetto giornaliero di chiamate a Google (Direttore/Analista 21/12): con la cache CDN se ne usano poche decine */
const GOOGLE_DAILY_CAP = 200;

type Review = { author: string; authorUrl?: string; photo?: string; rating: number; when: string; text: string; url?: string };

const clean = (s: unknown, max = 200) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const httpsOnly = (u: unknown) => (typeof u === "string" && /^https:\/\//.test(u) ? u : undefined);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); res.setHeader("Cache-Control", "no-store"); return res.status(405).json({ ok: false }); }
  // Solo l'indirizzo esatto: con parametri (?x=1, ?x=2…) ogni variante salterebbe la cache CDN e
  // arriverebbe a Google, a pagamento (nota Analista 21/12)
  if ((req.url || "").includes("?")) { res.setHeader("Cache-Control", "public, s-maxage=3600"); return res.status(400).json({ ok: false }); }
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const fail = (why: string) => {
    console.warn("[recensioni]", why);
    // anche l'errore resta in cache qualche minuto: se Google non risponde non lo si chiama a ogni visita
    res.setHeader("Cache-Control", "public, s-maxage=300");
    return res.status(200).json({ ok: false });
  };
  if (!key) return fail("chiave assente");
  try {
    // Oltre il tetto (o se il contatore non risponde) niente chiamata a Google: il sito mostra il link alla scheda
    let allowed = false;
    try { allowed = await dailyCap(getAdminDb(), "places_reviews", GOOGLE_DAILY_CAP); } catch { allowed = false; }
    if (!allowed) return fail("tetto giornaliero o contatore non disponibile");
    const r = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=it`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return fail(`HTTP ${r.status}`);
    const d = (await r.json()) as any;
    const reviews: Review[] = (Array.isArray(d.reviews) ? d.reviews : []).slice(0, 5).map((v: any) => ({
      author: clean(v?.authorAttribution?.displayName, 80) || "Utente Google",
      authorUrl: httpsOnly(v?.authorAttribution?.uri),
      photo: httpsOnly(v?.authorAttribution?.photoUri),
      rating: Math.max(0, Math.min(5, Math.round(Number(v?.rating) || 0))),
      when: clean(v?.relativePublishTimeDescription, 40),
      text: clean(v?.text?.text ?? v?.originalText?.text, MAX_TEXT),
      url: httpsOnly(v?.googleMapsUri),
    })).filter((v: Review) => v.rating > 0);
    res.setHeader("Cache-Control", "public, s-maxage=3600");
    return res.status(200).json({
      ok: true,
      rating: Number(d.rating) || null,
      count: Number(d.userRatingCount) || 0,
      mapsUrl: httpsOnly(d.googleMapsUri),
      reviews,
    });
  } catch (e) {
    return fail(String((e as Error)?.name || "errore"));
  }
}
