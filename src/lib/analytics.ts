import type { Firestore } from 'firebase/firestore/lite';
import { isFirebaseConfigured } from './firebaseConfig';
import { getLiteDb, liteFirestore } from './firestoreLite';
import { newSessionId } from './sessionId';

// Statistiche interne SPENTE (P1 volume, opzione B, Direttore 03/12): il sito non scrive più su
// analytics_events. Le visite si leggono in Google Analytics (GA4 e i suoi eventi restano invariati, in
// src/lib/ga.ts). I dati già raccolti restano in Firestore e si vedono in dashboard. Per riaccendere:
// true qui, più la regola di create su analytics_events in firestore.rules.
export const INTERNAL_ANALYTICS_ENABLED = false;

// Riferimenti risolti dopo il primo caricamento lazy di Firestore lite, così
// session_end (su pagehide) può scrivere in modo sincrono.
let db: Firestore | null = null;
let addEvent: ((e: any) => Promise<unknown>) | null = null;

const ensureDb = async () => {
  if (addEvent) return addEvent;
  const liteDb = await getLiteDb();
  if (!liteDb) return null;
  const { collection, addDoc, serverTimestamp } = await liteFirestore();
  db = liteDb;
  // L'ora la mette il server (le regole accettano solo created_at == request.time):
  // un orologio del browser sbagliato o falsificato non può spostare gli eventi nel tempo.
  addEvent = (e) => addDoc(collection(liteDb, 'analytics_events'), { ...e, created_at: serverTimestamp() });
  return addEvent;
};

const SESSION_KEY = 'inlab_sid';
const SESSION_START_KEY = 'inlab_sst';

// sessionStorage può non essere disponibile (navigazione privata, blocchi):
// in quel caso l'id e l'inizio sessione valgono solo per questa pagina
const mem = { sid: '', start: '' };
const getSessionId = (): string => {
  try {
    let sid = sessionStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = newSessionId();
      sessionStorage.setItem(SESSION_KEY, sid);
      sessionStorage.setItem(SESSION_START_KEY, Date.now().toString());
    }
    return sid;
  } catch {
    if (!mem.sid) { mem.sid = newSessionId(); mem.start = Date.now().toString(); }
    return mem.sid;
  }
};
const sessionStart = () => { try { return sessionStorage.getItem(SESSION_START_KEY) ?? mem.start; } catch { return mem.start; } };

const getDevice = (): 'mobile' | 'tablet' | 'desktop' => {
  const w = window.innerWidth;
  if (w < 640) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
};

const baseEvent = () => ({
  session_id: getSessionId(),
  user_agent: navigator.userAgent.slice(0, 200),
  device: getDevice(),
  path: window.location.pathname.slice(0, 300),
});

// "Non contare le mie visite su questo dispositivo" (richiesta di Nicola 25/10):
// flag tecnico locale, niente cookie. '1' = non contare, '0' = scelta esplicita
// di contare. Se localStorage non è disponibile (navigazione privata) vale solo
// per la sessione.
export const NO_TRACK_KEY = 'inlab_no_track';
const readFlag = (): string | null => {
  try { return localStorage.getItem(NO_TRACK_KEY); } catch {
    try { return sessionStorage.getItem(NO_TRACK_KEY); } catch { return null; }
  }
};
const writeFlag = (v: string) => {
  try { localStorage.setItem(NO_TRACK_KEY, v); } catch {
    try { sessionStorage.setItem(NO_TRACK_KEY, v); } catch { /* niente */ }
  }
};
export const isTrackingDisabled = () => readFlag() === '1';
export const setTrackingDisabled = (off: boolean) => writeFlag(off ? '1' : '0');
/** Admin in dashboard: il dispositivo smette di essere contato, se non c'è già una scelta esplicita. */
export const disableTrackingForAdmin = () => { if (readFlag() === null) writeFlag('1'); };

// Visitatori non umani (richiesta di Nicola 25/10): bot e crawler, browser
// automatici o headless, Lighthouse/PageSpeed. Calcolato una volta sola.
const BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|gtmetrix|phantomjs|puppeteer|playwright|selenium|facebookexternalhit|bingpreview|embedly|preview/i;
let botCache: boolean | null = null;
const isBot = () => {
  if (botCache === null) {
    try { botCache = !!(navigator as any).webdriver || BOT_UA.test(navigator.userAgent || ''); } catch { botCache = false; }
  }
  return botCache;
};

// Visite da non registrare
const skip = () => isBot() || isTrackingDisabled();

const queue: any[] = [];
let flushTimer: number | null = null;

const flush = async () => {
  if (!INTERNAL_ANALYTICS_ENABLED || queue.length === 0) return;
  const add = await ensureDb();
  if (!add) return;
  const batch = queue.splice(0, queue.length);
  try {
    await Promise.all(batch.map(add));
  } catch (e) {
    console.debug('[analytics] flush failed', e);
  }
};

const enqueue = (event: any) => {
  if (!INTERNAL_ANALYTICS_ENABLED || !isFirebaseConfigured() || skip()) return;
  queue.push(event);
  if (flushTimer) clearTimeout(flushTimer);
  flushTimer = window.setTimeout(flush, 1500);
};

export const trackPageview = (path?: string, referrer?: string) => {
  enqueue({
    ...baseEvent(),
    event_type: 'pageview',
    path: (path ?? window.location.pathname).slice(0, 300),
    referrer: (referrer ?? document.referrer ?? '').slice(0, 500) || null,
  });
};

let maxScroll = 0;
let lastScrollSent = 0;
let currentSection = '';

export const trackScroll = (depthPct: number, section?: string) => {
  if (depthPct > maxScroll) maxScroll = depthPct;
  const shouldSend = depthPct - lastScrollSent >= 10 || (section && section !== currentSection);
  if (!shouldSend) return;
  lastScrollSent = depthPct;
  if (section) currentSection = section;
  enqueue({
    ...baseEvent(),
    event_type: 'scroll',
    scroll_depth: Math.round(depthPct),
    section: (section ?? currentSection).slice(0, 60),
  });
};

export const trackClick = (target: string) => {
  enqueue({ ...baseEvent(), event_type: 'click', target: target.slice(0, 80) });
};

const trackSessionEnd = () => {
  const start = parseInt(sessionStart() || '0', 10);
  if (!INTERNAL_ANALYTICS_ENABLED || !start || !db || !addEvent || skip()) return;
  // Le regole accettano 0–86400 s (una scheda lasciata aperta per giorni conta come un giorno)
  const duration = Math.min(86400, Math.max(0, Math.round((Date.now() - start) / 1000)));
  addEvent({
    ...baseEvent(),
    event_type: 'session_end',
    duration,
    scroll_depth: maxScroll,
  }).catch(() => {});
};

let initialized = false;
export const initAnalytics = () => {
  if (!INTERNAL_ANALYTICS_ENABLED || initialized || !isFirebaseConfigured()) return;
  initialized = true;
  trackPageview();

  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    if (max <= 0) return;
    // Lo «scroll elastico» di iOS può dare valori fuori scala: le regole accettano solo 0–100
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    const sections = document.querySelectorAll<HTMLElement>('[data-section]');
    const mid = window.scrollY + window.innerHeight / 2;
    let active = '';
    sections.forEach((s) => {
      if (s.offsetTop <= mid && s.offsetTop + s.offsetHeight > mid) active = s.dataset.section ?? '';
    });
    trackScroll(pct, active);
  };

  let scrollTimer: number | null = null;
  window.addEventListener('scroll', () => {
    if (scrollTimer) return;
    scrollTimer = window.setTimeout(() => { scrollTimer = null; onScroll(); }, 250);
  }, { passive: true });

  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement)?.closest('[data-track]');
    if (target) trackClick(target.getAttribute('data-track') ?? 'unknown');
  });

  window.addEventListener('popstate', () => {
    maxScroll = 0; lastScrollSent = 0; currentSection = '';
  });

  window.addEventListener('beforeunload', trackSessionEnd);
  window.addEventListener('pagehide', trackSessionEnd);
  setInterval(flush, 10000);
};
