// Google Analytics 4 con consenso: lo script di Google viene caricato SOLO
// dopo che il visitatore ha accettato i cookie statistici dal banner.
// L'ID si imposta su Vercel con VITE_GA_ID (es. G-ABC123XYZ).

const RAW_ID = String(import.meta.env.VITE_GA_ID || '').trim();
export const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(RAW_ID) ? RAW_ID : '';

type Consent = 'granted' | 'denied';
const KEY = 'inlab_cookie_consent_v1';
const listeners = new Set<() => void>();

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

export const getConsent = (): Consent | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch { return null; }
};

// Dispositivi esclusi (Nicola, Ilaria: opzione «non contare le mie visite», chiave inlab_no_track):
// non vanno contati nemmeno da GA4.
const noTrack = () => { try { return localStorage.getItem('inlab_no_track') === '1'; } catch { return false; } };
/** Ferma GA4 su questo dispositivo (anche se lo script è già caricato). */
export const disableGa = () => { if (GA_ID) (window as any)['ga-disable-' + GA_ID] = true; };

let loaded = false;
const load = () => {
  if (loaded || !GA_ID || noTrack()) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  // page_view inviati a mano a ogni cambio pagina (il sito non ricarica)
  window.gtag('config', GA_ID, { send_page_view: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  gaPageview();
};

const deleteGaCookies = () => {
  const host = location.hostname;
  const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')];
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n === '_ga' || n.startsWith('_ga_')).forEach((name) => {
    domains.forEach((d) => { document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`; });
  });
};

export const setConsent = (c: Consent) => {
  try { localStorage.setItem(KEY, c); } catch { /* navigazione privata: vale solo per questa visita */ }
  if (c === 'granted') load();
  else {
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    deleteGaCookies();
  }
  listeners.forEach((fn) => fn());
};

/** Riapre il banner (link "Preferenze cookie" nel footer). */
let reopenFn: (() => void) | null = null;
export const onReopenConsent = (fn: () => void) => { reopenFn = fn; return () => { reopenFn = null; }; };
export const reopenConsent = () => reopenFn?.();
export const onConsentChange = (fn: () => void) => { listeners.add(fn); return () => listeners.delete(fn); };

export const gaPageview = () => {
  if (!loaded || getConsent() !== 'granted' || noTrack()) return;
  window.gtag?.('event', 'page_view', { page_location: location.href, page_path: location.pathname, page_title: document.title });
};

export const gaEvent = (name: string, params: Record<string, unknown> = {}) => {
  if (!loaded || getConsent() !== 'granted' || noTrack()) return;
  window.gtag?.('event', name, params);
};

// Contatti e profili ufficiali di InLab (telefono 329 565 4319, email inlab…, profili «inlab.communication»)
const INLAB_PHONE = '3295654319';
export const isInlabLink = (href: string): boolean => {
  const h = href.toLowerCase();
  if (h.startsWith('tel:')) return h.replace(/\D/g, '').endsWith(INLAB_PHONE);
  // WhatsApp: solo il numero (percorso di wa.me o parametro phone), mai il testo precompilato
  if (/wa\.me|whatsapp\.com/.test(h)) {
    try { const u = new URL(h); return (u.searchParams.get('phone') || u.pathname).replace(/\D/g, '').endsWith(INLAB_PHONE); } catch { return false; }
  }
  if (h.startsWith('mailto:')) return /^mailto:[^@?]*inlab[^@?]*@/.test(h);
  try { return /^\/(company\/)?inlab[._-]?communication\b/.test(new URL(h).pathname); } catch { return false; }
};

let started = false;
/** Da chiamare una volta all'avvio: carica GA se il consenso c'è già e traccia i clic sui contatti. */
export const initGa = () => {
  if (started) return;
  started = true;
  // ?escludimi=1 (link per Nicola e Ilaria): questo dispositivo non viene più contato, né da GA4
  // né dalle statistiche interne; il parametro si toglie subito dall'indirizzo.
  try {
    const u = new URL(location.href);
    if (u.searchParams.get('escludimi') === '1') {
      try { localStorage.setItem('inlab_no_track', '1'); } catch { /* navigazione privata */ }
      u.searchParams.delete('escludimi');
      history.replaceState(history.state, '', u.pathname + (u.search || '') + u.hash);
    }
  } catch { /* indirizzo non leggibile */ }
  if (!GA_ID) return;
  if (noTrack()) disableGa();
  if (getConsent() === 'granted') load();
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const kind = href.startsWith('tel:') ? 'telefono' : href.startsWith('mailto:') ? 'email'
      : /wa\.me|whatsapp\.com/.test(href) ? 'whatsapp' : /instagram\.com|facebook\.com|linkedin\.com|tiktok\.com/.test(href) ? 'social' : '';
    if (!kind) return;
    // Solo i contatti e i profili di InLab contano come contatto (d1, analisi del 07/12): telefono, email,
    // WhatsApp e social dei clienti nelle loro schede, o dei profili personali, vanno in un evento a parte.
    if (!isInlabLink(href)) gaEvent('client_link_click', { method: kind, link_url: href.slice(0, 200) });
    else if (kind === 'social') gaEvent('social_click', { link_url: href });
    else gaEvent('contact_click', { method: kind });
  }, { capture: true });
};
