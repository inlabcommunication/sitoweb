import React, { useEffect, useRef, useState } from 'react';
import { Star, ArrowUpRight } from 'lucide-react';

/**
 * Recensioni Google di InLab (brief SEO 21/12, RV1-RV5, ok di Nicola).
 * I dati arrivano da /api/recensioni (Places API, cache CDN max 1 ora) solo quando il blocco
 * entra in vista: niente contenuti Google nell'HTML statico (termini Google Maps Platform).
 * Altezza fissa in ogni stato, così la pagina non salta (CLS 0). Nessun dato strutturato Review.
 */
const PLACE_ID = 'ChIJteUHKTufnSQRhDWEjdzD-AE';
const FALLBACK_URL = `https://www.google.com/maps/place/?q=place_id:${PLACE_ID}`;
const CARD_H = 236;

type Review = { author: string; authorUrl?: string; photo?: string; rating: number; when: string; text: string; url?: string };
type Data = { ok: boolean; rating?: number | null; count?: number; mapsUrl?: string; reviews?: Review[] };

const Stars = ({ n, size = 13 }: { n: number; size?: number }) => (
  <span aria-label={`${n} stelle su 5`} style={{ display: 'inline-flex', gap: 2 }}>
    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} aria-hidden fill={i <= n ? 'var(--a)' : 'none'} color="var(--a)" />)}
  </span>
);

export const GoogleReviews = () => {
  const ref = useRef<HTMLElement>(null);
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const load = () => fetch('/api/recensioni').then((r) => r.json()).then((d: Data) => setData(d)).catch(() => setData({ ok: false }));
    if (!('IntersectionObserver' in window)) { load(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); load(); }
    }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ok = !!data?.ok && (data.reviews?.length || 0) > 0;
  const mapsUrl = data?.mapsUrl || FALLBACK_URL;

  return (
    <section ref={ref} data-lastmod="ignore" aria-labelledby="recensioni-google" style={{ padding: '6rem 2rem', borderBottom: '.5px solid var(--b)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <p className="section-label">Recensioni Google</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1rem', marginBottom: '2rem', minHeight: 64 }}>
          <h2 id="recensioni-google" style={{ fontFamily: 'var(--fd)', fontSize: 'clamp(2.4rem,4.5vw,4rem)', lineHeight: .9, fontWeight: 400 }}>
            COSA DICONO<br /><span className="stroke">DI NOI</span>
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14, color: 'var(--m)', minWidth: 240, minHeight: 44 }}>
            {ok && data?.rating ? <><span style={{ fontFamily: 'var(--fd)', fontSize: 34, color: 'var(--t)' }}>{data.rating.toFixed(1).replace('.', ',')}</span><Stars n={Math.round(data.rating)} size={15} /><span>{data.count} recensioni</span></> : null}
          </div>
        </div>

        <div style={{ height: CARD_H, display: 'flex', gap: '1rem', overflowX: 'auto', scrollSnapType: 'x mandatory', paddingBottom: 6 }}>
          {ok ? data!.reviews!.map((r, i) => (
            <article key={i} className="card" style={{ flex: '0 0 min(320px, 82vw)', height: CARD_H - 6, scrollSnapAlign: 'start', padding: '1.4rem', display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {r.photo ? <img src={r.photo} alt="" width={32} height={32} loading="lazy" referrerPolicy="no-referrer" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} /> : null}
                <div style={{ minWidth: 0 }}>
                  {r.authorUrl
                    ? <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, fontWeight: 500, color: 'var(--t)' }}>{r.author}</a>
                    : <span style={{ fontSize: 14, fontWeight: 500 }}>{r.author}</span>}
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: 'var(--m)' }}><Stars n={r.rating} />{r.when}</div>
                </div>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--m)', display: '-webkit-box', WebkitLineClamp: 5, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{r.text}</p>
              {r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ marginTop: 'auto', fontSize: 12, color: 'var(--a)' }}>Leggi su Google</a> : null}
            </article>
          )) : (
            <div className="card" style={{ flex: '1 1 auto', height: CARD_H - 6, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.4rem', textAlign: 'center' }}>
              <span style={{ fontSize: 14, color: 'var(--m)' }}>{data ? 'Le recensioni dei nostri clienti sono sulla scheda Google di InLab.' : 'Caricamento delle recensioni…'}</span>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginTop: '1.2rem', fontSize: 12, color: 'var(--m)' }}>
          <span>Recensioni fornite da Google</span>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="foot-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 44, fontSize: 14, color: 'var(--a)' }}>
            Leggi le recensioni su Google <ArrowUpRight size={13} />
          </a>
        </div>
        {/* Spazio sempre riservato (niente salto di layout quando arrivano le recensioni): visibile solo con le recensioni */}
        <p aria-hidden={!ok} style={{ visibility: ok ? 'visible' : 'hidden', marginTop: '.6rem', fontSize: 12, lineHeight: 1.5, color: 'var(--m)', maxWidth: 640 }}>
          Recensioni da Google Maps, nell'ordine di rilevanza scelto da Google. InLab non le seleziona e non verifica se chi scrive è stato cliente.
        </p>
      </div>
    </section>
  );
};
