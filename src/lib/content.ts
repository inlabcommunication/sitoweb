import { startTransition, useEffect, useState } from 'react';
import { getLiteDb, liteFirestore } from './firestoreLite';
import { WEBSITE_CONTENT } from '../constants';
import { getClientId, normalizeClients } from './clientUtils';
import { instagramPost } from './instagram';
import { withPrefill } from '../data/otherClients';

export type SiteContent = typeof WEBSITE_CONTENT;

// Versione dello schema dei contenuti. Le sezioni sotto sono collegate alla
// dashboard dalla v2: i valori salvati con versioni precedenti (testi vecchi,
// sede "Taranto", profilo Prince…) vengono ignorati finché un admin non salva
// di nuovo dalla dashboard aggiornata.
// Dalla v3 l'elenco clienti salvato è quello definitivo (i clienti eliminati
// in dashboard restano eliminati) e ci sono casi studio ed esempi per servizio.
export const CONTENT_SCHEMA = 3;
const V2_SECTIONS = ['manifesto', 'metodo', 'stats', 'cta', 'studio', 'contact'];

function dropStaleSections(saved: any) {
  if (!saved || saved.schemaVersion >= 2) return saved;
  const clean = { ...saved };
  for (const k of V2_SECTIONS) delete clean[k];
  if (clean.hero) { clean.hero = { ...clean.hero }; delete clean.hero.mini_stats; }
  return clean;
}

let cached: SiteContent | null = null;
const listeners = new Set<(c: SiteContent) => void>();

// Impronta dei dati salvati: se Firestore restituisce gli stessi dati già in
// pagina, i componenti non vengono ridisegnati.
let savedKey = '';
const stableKey = (v: any): string => JSON.stringify(v, (_k, x) =>
  x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

// true se i contenuti in memoria vengono dal blocco nella pagina (versione
// ridotta): la dashboard li ricarica completi prima di modificarli.
let cachedSlim = false;

/**
 * Versione ridotta per il blocco #site-content nella pagina: il codice di
 * incorporamento Instagram dei reel (quasi tutto il peso del documento)
 * diventa il solo link del post, che è l'unica parte usata dal sito.
 */
const slimReels = (items: any[]) => items.map((c: any) => !Array.isArray(c?.reels) ? c : {
  ...c,
  reels: c.reels.map((r: any) => {
    if (!r || typeof r.embed !== 'string') return r;
    const post = instagramPost(r.embed);
    return { ...r, embed: post ? `https://www.instagram.com/${post.kind}/${post.id}/` : '' };
  }),
});

/**
 * Esempi delle pagine servizio che puntano a un cliente o a un caso studio che
 * non esiste più (es. un cliente rimosso): la card non li mostra, quindi si
 * tolgono anche dai dati, perché non restino nel JSON di ogni pagina
 * (segnalazione analista 10/10). "Esiste" = stesso criterio della card:
 * clients.items (normalizzati) e cases.items del contenuto unito.
 */
const dropOrphanExamplesFrom = (examples: any, merged: any) => {
  if (!examples || typeof examples !== 'object' || Array.isArray(examples)) return examples;
  const clientIds = new Set(normalizeClients(merged?.clients?.items || []).map((c: any) => c.id));
  const caseIds = new Set(((merged?.cases?.items || []) as any[]).map((c: any) => c?.id));
  const out: any = {};
  for (const [slug, list] of Object.entries(examples)) {
    out[slug] = !Array.isArray(list) ? list : list.filter((e: any) =>
      e?.kind === 'client' ? clientIds.has(e.clientId) : e?.kind === 'case' ? caseIds.has(e.caseId) : true);
  }
  return out;
};
const dropOrphanExamples = (content: any) =>
  content?.serviceExamples ? { ...content, serviceExamples: dropOrphanExamplesFrom(content.serviceExamples, content) } : content;

export const slimForPage = (saved: any) => {
  // J1 (SEO 19/12): i testi vecchi salvati in dashboard non finiscono nell'HTML
  let out = saved ? identityFix(saved) : saved;
  if (out?.serviceExamples) {
    const clean = dropStaleSections(out);
    const merged = normalizeSiteContent(deepMerge(WEBSITE_CONTENT, clean), clean?.schemaVersion >= 3);
    out = { ...out, serviceExamples: dropOrphanExamplesFrom(out.serviceExamples, merged) };
  }
  // stesso trattamento per i clienti e per gli "Altri clienti" (schede complete)
  for (const key of ['clients', 'otherClients']) {
    const items = out?.[key]?.items;
    if (Array.isArray(items)) out = { ...out, [key]: { ...out[key], items: slimReels(items) } };
  }
  // Cifre dei casi studio «da confermare»: il sito non le mostra, quindi non vanno nemmeno nel JSON
  // della pagina. Solo qui (non nei dati salvati): la dashboard le conserva finché Nicola non le conferma.
  const cases = out?.cases?.items;
  if (Array.isArray(cases)) out = { ...out, cases: { ...out.cases, items: cases.map((cs: any) => !Array.isArray(cs?.blocks) ? cs : {
    ...cs,
    blocks: cs.blocks.map((b: any) => b?.type === 'stats' && /da confermare/i.test(String(b.note || '')) ? { ...b, items: [], note: '' } : b),
  }) } };
  return out;
};

/** Contenuti salvati in dashboard: per l'HTML statico (al build) e, nel browser, dal blocco #site-content. */
export const primeContent = (saved: any, slim = false) => {
  const clean = dropStaleSections(saved);
  cached = dropOrphanExamples(normalizeSiteContent(deepMerge(WEBSITE_CONTENT, clean), clean?.schemaVersion >= 3));
  savedKey = stableKey(slim ? saved : slimForPage(saved));
  cachedSlim = slim;
};

// Contenuti predefiniti: sempre lo stesso oggetto, così se Firestore non c'è
// (o non risponde) useContent non riceve un oggetto "nuovo" uguale al primo.
// Non va in `cached`: la dashboard deve sempre leggere i dati veri.
let defaults: SiteContent | null = null;
const defaultContent = () => (defaults ??= normalizeSiteContent(WEBSITE_CONTENT));

export const getContent = (): SiteContent => cached ?? defaultContent();

// Copia di sessione di site_content (sessionStorage, si cancella alla chiusura
// della scheda): undefined = da leggere, null = lettura sospesa dopo un errore.
const SESSION_KEY = 'inlab_sc';
const SESSION_MAX_AGE = 30 * 60 * 1000;
const readSessionContent = (): any | null | undefined => {
  try {
    const v = sessionStorage.getItem(SESSION_KEY);
    if (!v) return undefined;
    const d = JSON.parse(v);
    if (d?.failed) return Date.now() - d.at < SESSION_MAX_AGE ? null : undefined;
    return d?.raw && Date.now() - d.at < SESSION_MAX_AGE ? d.raw : undefined;
  } catch { return undefined; }
};
const writeSessionContent = (raw: any) => {
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ at: Date.now(), raw })); } catch { /* spazio pieno o non disponibile */ }
};
const markSessionContentFailed = () => {
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ at: Date.now(), failed: true })); } catch { /* niente */ }
};

/** full = servono i dati completi (dashboard), non la versione ridotta della pagina. */
export const loadContent = async (forceRefresh = false, full = false): Promise<SiteContent> => {
  if (cached && !forceRefresh && !(full && cachedSlim)) return cached;
  try {
    const db = await getLiteDb();
    if (!db) {
      // dashboard: mai lavorare (e poi salvare) sui contenuti predefiniti al posto di quelli veri
      if (full) throw new Error('contenuti completi non disponibili');
      cached ??= defaultContent(); return cached;
    }
    // Sito pubblico: una lettura di site_content per sessione del visitatore (al
    // massimo ogni 30 minuti), e dopo un errore (es. quota esaurita, 27/10) nessun
    // nuovo tentativo in questa sessione. La dashboard (full) legge sempre.
    const session = !full ? readSessionContent() : undefined;
    if (session === null) { cached ??= defaultContent(); return cached; }
    let raw: any;
    let exists = true;
    if (session) raw = session;
    else {
      const { doc, getDoc } = await liteFirestore();
      const snap = await getDoc(doc(db, 'app', 'site_content'));
      exists = snap.exists();
      raw = exists ? snap.data() : null;
      if (!full && exists) writeSessionContent(raw);
    }
    if (exists) {
      const key = stableKey(slimForPage(raw));
      if (cached && key === savedKey && !(full && cachedSlim)) return cached;
      savedKey = key;
      cachedSlim = false;
      const saved = dropStaleSections(raw);
      cached = dropOrphanExamples(normalizeSiteContent(deepMerge(WEBSITE_CONTENT, saved), saved?.schemaVersion >= 3));
    } else {
      cached = normalizeSiteContent(WEBSITE_CONTENT);
    }
  } catch (e) {
    // La dashboard non deve mai modificare (e poi salvare) la versione ridotta né i
    // contenuti predefiniti: se la lettura fallisce (es. quota Firestore esaurita,
    // 27/10) l'editor mostra l'errore invece di partire dai valori del codice.
    if (full) throw e;
    markSessionContentFailed();
    console.warn('[content] fallback ai contenuti statici', e);
    cached ??= defaultContent();
  }
  return cached;
};

export const saveContent = async (newContent: SiteContent): Promise<boolean> => {
  // Scrittura dalla dashboard: usa l'SDK completo (già caricato in /admin) così
  // la richiesta porta il token di autenticazione dell'admin.
  const [{ db }, { doc, setDoc }] = await Promise.all([import('./firebase'), import('firebase/firestore')]);
  if (!db) return false;
  try {
    const prepared = { ...normalizeSiteContent(newContent, true), schemaVersion: CONTENT_SCHEMA } as SiteContent;
    await setDoc(doc(db, 'app', 'site_content'), prepared);
    // l'anteprima (stessa scheda) deve rileggere subito il database, non la copia di sessione di 30 minuti
    try { sessionStorage.removeItem(SESSION_KEY); } catch { /* niente copia */ }
    cached = prepared;
    cachedSlim = false;
    listeners.forEach((fn) => fn(prepared));
    return true;
  } catch (e) {
    console.error('[content] save failed', e);
    return false;
  }
};

export const subscribeContent = (fn: (c: SiteContent) => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

// Aggiornamento da Firestore una sola volta per visita, condiviso da tutti i
// componenti: prima ogni sezione che usava i contenuti rifaceva la stessa
// richiesta (8+ scaricamenti uguali da ~19 KB sulla home, 03/10).
let refreshOnce: Promise<SiteContent> | null = null;
export const useContent = (): SiteContent => {
  // Lo stesso oggetto per tutti i componenti e per loadContent: se i dati non
  // cambiano, nessun aggiornamento dopo l'hydration.
  const [content, setContent] = useState<SiteContent>(() => cached ?? defaultContent());
  useEffect(() => {
    // In una transition: un aggiornamento arrivato mentre il blocco Suspense di
    // una pagina lazy non è ancora agganciato non deve farlo ridisegnare.
    (refreshOnce ??= loadContent(true)).then(c => { startTransition(() => setContent(c)); });
    return subscribeContent(setContent);
  }, []);
  return content;
};

/** authoritative = l'elenco clienti salvato è completo (non va unito ai clienti predefiniti) */
// Identità (Nicola 13/12, «falla con il deploy»): i vecchi testi esatti salvati in dashboard
// si leggono con quelli nuovi. Solo uguaglianza esatta: un testo diverso scritto da Nicola resta
// com'è. Vale per sito, HTML statico e dashboard: al primo Salva Firestore ha già il testo nuovo.
const IDENTITY_TEXT: Record<'tag' | 'fullLocation', [string, string]> = {
  tag: ['Agenzia di comunicazione a Castellaneta (TA): social, video, siti e Meta Ads', 'Studio creativo a Castellaneta (TA): social, video, siti e Meta Ads'],
  fullLocation: ['Agenzia di comunicazione — Taranto, Puglia', 'Studio creativo — Castellaneta, Puglia'],
};
const identityFix = (content: any) => {
  const [oldTag, newTag] = IDENTITY_TEXT.tag;
  const [oldLoc, newLoc] = IDENTITY_TEXT.fullLocation;
  const out = { ...content };
  if (String(out?.hero?.tag || '').trim() === oldTag) out.hero = { ...out.hero, tag: newTag };
  if (String(out?.brand?.fullLocation || '').trim() === oldLoc) out.brand = { ...out.brand, fullLocation: newLoc };
  // Il vecchio «record» da 840 mila contraddice il reel da 1,4 milioni di /video (Direttore 26/12):
  // vale solo per il valore vecchio esatto, un numero diverso scritto in dashboard resta com'è.
  if (Array.isArray(out?.stats) && out.stats.some((x: any) => Number(x?.value) === 840000)) {
    out.stats = out.stats.map((x: any) => Number(x?.value) === 840000
      ? { ...x, value: 1400000, label: 'Visualizzazioni di un solo reel', short: 'visualizzazioni di un reel' } : x);
  }
  // Esempi delle pagine servizio (es. Paresteta su /meta-ads): «Campagna in 5 fasi» → «in più fasi»
  if (out?.serviceExamples && JSON.stringify(out.serviceExamples).includes('Campagna in 5 fasi')) {
    out.serviceExamples = JSON.parse(JSON.stringify(out.serviceExamples).split('Campagna in 5 fasi').join('Campagna in più fasi'));
  }
  return out;
};

function normalizeSiteContent(rawContent: any, authoritative = false): SiteContent {
  const content = identityFix(rawContent);
  const clients = mergeClientItems(authoritative ? [] : WEBSITE_CONTENT.clients?.items || [], content?.clients?.items || []);
  // "Altri clienti": testi preparati per le schede ancora vuote (vedi OTHER_CLIENTS_PREFILL)
  const other = Array.isArray(content?.otherClients?.items)
    ? { otherClients: { ...content.otherClients, items: withPrefill(content.otherClients.items) } } : {};
  return {
    ...content,
    ...other,
    clients: {
      ...WEBSITE_CONTENT.clients,
      ...(content?.clients || {}),
      items: clients,
    },
  } as SiteContent;
}

// Clienti di esempio della prima versione del sito: se sono rimasti salvati in
// Firestore non vanno mostrati accanto ai clienti reali.
const DEMO_CLIENT_IDS = new Set([
  'ristorante-da-mario', 'studio-medico-rossi', 'parrucchiere-chic', 'moda-pugliese',
  'bar-centrale', 'officina-auto', 'agriturismo-sole', 'hotel-marina',
]);

function mergeClientItems(defaultItems: any[] = [], savedItems: any[] = []) {
  const merged = new Map<string, any>();

  normalizeClients(defaultItems).forEach((client) => {
    merged.set(getClientId(client), client);
  });

  normalizeClients(savedItems).filter((client) => !DEMO_CLIENT_IDS.has(getClientId(client))).forEach((client) => {
    const id = getClientId(client);
    const nameId = client.name ? getClientId({ name: client.name }) : id;
    const finalId = merged.has(id) ? id : merged.has(nameId) ? nameId : id;
    const base = merged.get(finalId) || {};

    merged.set(finalId, {
      ...base,
      ...client,
      id: finalId,
      services: client.services?.length ? client.services : base.services || [],
      results: client.results?.length ? client.results : base.results || [],
      gallery: client.gallery?.length ? client.gallery : base.gallery || [],
      reels: client.reels?.length ? client.reels : base.reels || [],
    });
  });

  return [...merged.values()];
}

function deepMerge(target: any, source: any): any {
  if (Array.isArray(source)) return source;
  if (typeof source !== 'object' || source === null) return source;
  const out: any = { ...target };
  for (const k of Object.keys(source)) {
    if (k in target && typeof target[k] === 'object' && !Array.isArray(target[k])) {
      out[k] = deepMerge(target[k], source[k]);
    } else {
      out[k] = source[k];
    }
  }
  return out;
}

// Nel browser: stessi contenuti dell'HTML statico già dal primo render (in
// fondo al modulo, dopo le funzioni e le costanti che primeContent usa).
if (typeof document !== 'undefined') {
  try {
    const el = document.getElementById('site-content');
    if (el?.textContent) primeContent(JSON.parse(el.textContent), true);
  } catch (e) {
    console.warn('[content] contenuti in pagina non letti', e);
  }
}
