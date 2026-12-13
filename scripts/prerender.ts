// Dopo `vite build`: crea un HTML per ogni pagina con <head> già corretto
// (titolo, description, canonical, Open Graph, JSON-LD), più sitemap.xml e
// robots.txt. Il dominio viene da VITE_SITE_URL (o SITE_URL).
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { AGENCY_CITIES, EXTRA_AGENCY_CITIES, EXTRA_SERVICE_CITIES, citySlug, agencyPath, AUTHORS, LEGAL_NOTICE, authorPath, CITIES, getBlogPosts, getClients, getSeo, listRoutes, organizationJsonLd, registerBlogPosts, registerContent, SERVICES_SEO, SITE_URL, BUSINESS } from '../src/seo/routes';
import { BLOG_SEED, mergePosts, normalizePost } from '../src/data/blogSeed';

const DIST = join(process.cwd(), 'dist');
// index.html contiene l'indirizzo provvisorio: sostituito ovunque col dominio attuale
const template = readFileSync(join(DIST, 'index.html'), 'utf-8').split('https://sitoweb-beta.vercel.app').join(SITE_URL);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const json = (o: object) => JSON.stringify(o).replace(/</g, '\\u003c');

const setAttr = (html: string, selector: RegExp, value: string) => {
  if (!selector.test(html)) throw new Error(`Tag non trovato in index.html: ${selector}`);
  return html.replace(selector, (_m, before) => `${before}${esc(value)}"`);
};

// Google Search Console: codice di verifica (metodo "tag HTML"). Si può
// incollare solo il codice o l'intero tag <meta ...>.
const GSC = (() => {
  const raw = String(process.env.VITE_GSC_VERIFICATION || '').trim();
  const code = raw.match(/content="([^"]+)"/)?.[1] ?? raw;
  return /^[A-Za-z0-9_-]{10,100}$/.test(code) ? code : '';
})();
if (process.env.VITE_GSC_VERIFICATION && !GSC) console.warn('[prerender] VITE_GSC_VERIFICATION non valido: ignorato');

// Pagine caricate a parte (lazy): il loro file va precaricato subito, insieme
// a quelli della pagina, invece di aspettare che lo chieda React (richiesta
// Performance 02/10: sul blog arrivava dopo i file di Firebase e la pagina
// veniva ridisegnata in ritardo). Nomi dei file dal manifest di Vite.
const MANIFEST = join(DIST, '.vite', 'manifest.json');
const manifest: Record<string, { file: string; imports?: string[] }> =
  existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf-8')) : {};
const lazyPage = (path: string) =>
  path === '/privacy' ? 'src/pages/PrivacyPage.tsx'
  : path === '/dove-lavoriamo' ? 'src/pages/DoveLavoriamoPage.tsx'
  : path === '/blog' || path.startsWith('/blog/') || path.startsWith('/autori/') ? 'src/pages/BlogPages.tsx'
  : path.startsWith('/casi-studio/') ? 'src/pages/CaseStudyPages.tsx'
  : '';
const preloadTags = (path: string) => {
  const entry = manifest[lazyPage(path)];
  if (!entry) return '';
  const files = [entry.file, ...(entry.imports || []).filter((k) => k !== 'index.html').map((k) => manifest[k]?.file)]
    .filter((f): f is string => !!f && !template.includes(`/${f}"`));
  return files.map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join('\n    ');
};

// Cover del blog (elemento LCP di /blog e degli articoli): preload in <head>,
// prima dei modulepreload, con gli stessi srcset e sizes del <picture> in
// BlogPages.tsx, così parte subito e non viene scaricata due volte
// (richiesta Performance 02/10). Solo per le cover locali con la .webp.
const coverPreload = (path: string) => {
  const posts = getBlogPosts();
  const post = path === '/blog' ? posts[0] : path.startsWith('/blog/') ? posts.find((p) => `/blog/${p.slug}` === path) : undefined;
  const m = post?.cover?.match(/^\/blog\/([^/]+)\/cover\.jpg$/);
  if (!m || !existsSync(join(DIST, 'blog', m[1], 'cover.webp'))) return '';
  const base = `/blog/${m[1]}`;
  const srcset = [480, 800].filter((w) => existsSync(join(DIST, 'blog', m[1], `cover-${w}.webp`)))
    .map((w) => `${base}/cover-${w}.webp ${w}w`).concat(`${base}/cover.webp 1600w`).join(', ');
  const sizes = path === '/blog' ? '(max-width: 768px) 100vw, 800px' : '(max-width: 768px) 100vw, 1080px';
  return `<link rel="preload" as="image" type="image/webp" imagesrcset="${srcset}" imagesizes="${sizes}" fetchpriority="high">`;
};

const render = (path: string, body = '') => {
  const seo = getSeo(path);
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`);
  html = setAttr(html, /(<meta name="description" content=")[^"]*"/, seo.description);
  html = setAttr(html, /(<meta name="robots" content=")[^"]*"/, seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
  html = setAttr(html, /(<link rel="canonical" href=")[^"]*"/, seo.canonical);
  html = setAttr(html, /(<meta property="og:url" content=")[^"]*"/, seo.canonical);
  html = setAttr(html, /(<meta property="og:title" content=")[^"]*"/, seo.title);
  html = setAttr(html, /(<meta property="og:description" content=")[^"]*"/, seo.description);
  html = setAttr(html, /(<meta property="og:image" content=")[^"]*"/, seo.image);
  html = setAttr(html, /(<meta name="twitter:title" content=")[^"]*"/, seo.title);
  html = setAttr(html, /(<meta name="twitter:description" content=")[^"]*"/, seo.description);
  html = setAttr(html, /(<meta name="twitter:image" content=")[^"]*"/, seo.image);
  html = html.replace(/<script type="application\/ld\+json" data-seo="org">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" data-seo="org">${json(organizationJsonLd())}</script>`);
  const pageLd = seo.jsonLd.map((o) => `<script type="application/ld+json" data-seo="page">${json(o)}</script>`).join('\n    ');
  const gsc = GSC ? `<meta name="google-site-verification" content="${esc(GSC)}" />\n    ` : '';
  // Testo dell'articolo per il browser (il JS del sito non lo contiene più): stesso
  // testo dell'HTML statico, così la pagina si aggancia senza ridisegnarsi.
  const post = path.startsWith('/blog/') ? getBlogPosts().find((p) => `/blog/${p.slug}` === path) : undefined;
  const postTag = post?.content ? `<script type="application/json" id="post-content">${json({ slug: post.slug, content: post.content })}</script>` : '';
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>${contentTag}${postTag}`);
  const cover = coverPreload(path);
  if (cover) html = html.replace(/<link rel="modulepreload"/, `${cover}\n    <link rel="modulepreload"`);
  const preload = preloadTags(path);
  return html.replace('</head>', `    ${gsc}${preload ? preload + '\n    ' : ''}${pageLd}\n  </head>`);
};

// Articoli pubblicati dalla dashboard (Firestore, API REST pubblica: le regole
// consentono di leggere solo quelli con published == true). Se Firestore non è
// raggiungibile il build continua con i soli articoli inclusi nel codice.
const fromValue = (v: any): any => {
  if (!v) return undefined;
  if ('stringValue' in v) return v.stringValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromValue);
  if ('mapValue' in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, fromValue(x)]));
  return undefined;
};

// Su Vercel un build senza i dati della dashboard (quota Firestore esaurita,
// errore 5xx, timeout) pubblicherebbe pagine con i contenuti predefiniti al posto
// di quelli veri (27/10): meglio fermare il build, così resta online il deploy
// precedente buono. Vale solo per il deploy di produzione: le anteprime non
// vanno online e servono anche per usare la dashboard (che legge Firestore dal
// vivo). In locale si continua con i predefiniti. Il 404 (documento che non
// esiste) non è un errore. Per forzare: PRERENDER_ALLOW_DEFAULTS=1.
// Deploy di produzione: VERCEL_ENV, oppure VERCEL_TARGET_ENV (variabili di sistema di Vercel).
// Una sola costante per la guardia qui sotto e per IndexNow; l'ambiente va sempre nel log.
const IS_PROD = process.env.VERCEL_ENV === 'production' || process.env.VERCEL_TARGET_ENV === 'production';
const ENV_INFO = `VERCEL=${process.env.VERCEL || '-'} VERCEL_ENV=${process.env.VERCEL_ENV || '-'} VERCEL_TARGET_ENV=${process.env.VERCEL_TARGET_ENV || '-'}`;
console.log(`[prerender] ambiente: ${ENV_INFO}`);
const failBuild = (what: string, msg: string) => {
  if (IS_PROD && process.env.PRERENDER_ALLOW_DEFAULTS !== '1') {
    console.error(`[prerender] ${what} non letti da Firestore (${msg}): build fermato per non pubblicare pagine senza i dati della dashboard.`);
    process.exit(1);
  }
};

// Contenuti salvati dalla dashboard (documento pubblico app/site_content):
// dalla versione 3 elenco clienti e casi studio salvati sono quelli definitivi.
async function fetchSiteContent() {
  // Senza ?key=: il documento è pubblico e si legge anche senza chiave. Con la chiave, una
  // restrizione per HTTP referrer (SECURITY.md punto 6) farebbe fallire il build, perché dal
  // server di Vercel non parte nessun Referer (segnalazione analista 12/11).
  const project = process.env.VITE_FIREBASE_PROJECT_ID;
  if (!project) return null;
  try {
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/(default)/documents/app/site_content`, { signal: AbortSignal.timeout(10000) });
    if (r.status === 404) return null;
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const doc = (await r.json()) as any;
    return Object.fromEntries(Object.entries(doc.fields || {}).map(([k, v]) => [k, fromValue(v)])) as any;
  } catch (e) {
    console.warn('[prerender] contenuti dashboard non caricati:', (e as Error).message);
    failBuild('contenuti della dashboard', (e as Error).message);
    return null;
  }
}

async function fetchRemotePosts() {
  // Senza ?key=, come fetchSiteContent: gli articoli pubblicati si leggono senza chiave
  const project = process.env.VITE_FIREBASE_PROJECT_ID;
  if (!project) return [];
  try {
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/(default)/documents:runQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ structuredQuery: {
        from: [{ collectionId: 'blog_posts' }],
        where: { fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } } },
        limit: 500,
      } }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const rows = (await r.json()) as any[];
    return rows.filter((x) => x.document).map((x) => {
      const doc = x.document;
      const data = Object.fromEntries(Object.entries(doc.fields || {}).map(([k, v]) => [k, fromValue(v)]));
      return normalizePost(doc.name.split('/').pop(), data);
    });
  } catch (e) {
    console.warn('[prerender] articoli Firestore non caricati:', (e as Error).message);
    failBuild('articoli del blog', (e as Error).message);
    return [];
  }
}

// Contenuti della dashboard dentro la pagina (richiesta Performance 02/10): il
// browser parte dagli stessi testi dell'HTML statico invece che dai testi
// predefiniti, così il hero non cambia testo quando arriva Firestore (CLS e
// LCP su mobile). È un blocco di dati, non viene eseguito: la CSP non cambia.
// Il documento è già pubblico (lo legge ogni visitatore da Firestore).
let contentTag = '';
const CONTENT_TAG_MAX = 100_000;

async function main() {
const saved = await fetchSiteContent();

if (saved && saved.schemaVersion >= 3) {
  registerContent(saved);
  console.log(`[prerender] contenuti dashboard: ${saved.clients?.items?.length ?? 0} clienti, ${saved.cases?.items?.length ?? 0} casi studio`);
}
const remotePosts = await fetchRemotePosts();
const posts = mergePosts(BLOG_SEED, remotePosts);
registerBlogPosts(posts);
console.log(`[prerender] blog: ${remotePosts.length} articoli da Firestore`);

// Testo delle pagine nell'HTML statico (per motori di ricerca e sistemi AI):
// stesso codice React del sito, compilato da `vite build --ssr`. Se il
// rendering di una pagina fallisce, la pagina viene scritta come prima
// (senza testo) e il build continua: il sito non si blocca mai per questo.
type Ssr = { renderPage: (p: string) => Promise<string>; primeContent: (c: any) => void; slimForPage: (c: any) => any; primeBlogPosts: (p: any[]) => void };
let ssr: Ssr | null = null;
try {
  ssr = await import(pathToFileURL(join(process.cwd(), 'dist-ssr', 'entry-server.mjs')).href) as Ssr;
  if (saved) {
    ssr.primeContent(saved);
    // Versione ridotta (reel Instagram come semplice link): stessi testi.
    const tag = `<script type="application/json" id="site-content">${json(ssr.slimForPage(saved))}</script>`;
    if (tag.length <= CONTENT_TAG_MAX) contentTag = tag;
    console.log(`[prerender] contenuti nella pagina: ${(tag.length / 1024).toFixed(1)} KB${contentTag ? '' : ' (troppo grandi, non inseriti)'}`);
  }
  ssr.primeBlogPosts(posts);
} catch (e) {
  console.warn('[prerender] HTML statico non disponibile, pagine senza testo:', (e as Error).message);
}
let ssrFailed = 0;
const body = async (path: string) => {
  if (!ssr) return '';
  try { return await ssr.renderPage(path); }
  catch (e) { ssrFailed++; console.warn(`[prerender] testo non generato per ${path}:`, (e as Error).message); return ''; }
};

// Immagini di ogni pagina per la sitemap immagini: prese dall'HTML statico
// appena generato, solo quelle con testo alternativo (le decorative hanno alt=""),
// solo file del nostro dominio o di Cloudinary, al massimo 20 per pagina.
const pageImages = new Map<string, string[]>();
const imagesOf = (html: string): string[] => {
  const out = new Set<string>();
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const src = /\ssrc="([^"]+)"/.exec(tag)?.[1]?.replace(/&amp;/g, '&');
    const alt = /\salt="([^"]*)"/.exec(tag)?.[1] ?? '';
    if (!src || !alt.trim()) continue;
    if (src.startsWith('/') && !src.startsWith('//')) out.add(SITE_URL + src);
    else if (src.startsWith('https://res.cloudinary.com/')) out.add(src);
    if (out.size >= 20) break;
  }
  return [...out];
};

// Impronta del contenuto principale di ogni pagina (title, description, testo senza i blocchi marcati
// data-lastmod="ignore": menu, piè di pagina, «Dal blog», link alle altre città). La usano la lastmod
// (T3, analista 30/11) e IndexNow (Direttore 03/12): un articolo nuovo o un lotto di città non fanno
// risultare cambiate tutte le pagine.
const contentHash = new Map<string, string>();
const stripIgnored = (html: string): string => {
  let out = html;
  for (let guard = 0; guard < 50; guard++) {
    const m = /<([a-z]+)\b[^>]*\bdata-lastmod="ignore"[^>]*>/i.exec(out);
    if (!m) break;
    const tag = m[1].toLowerCase();
    const open = new RegExp(`<${tag}\\b`, 'gi'), close = new RegExp(`</${tag}>`, 'gi');
    let depth = 1, i = m.index + m[0].length, end = -1;
    while (depth > 0) {
      open.lastIndex = i; close.lastIndex = i;
      const o = open.exec(out), c = close.exec(out);
      if (!c) break;
      if (o && o.index < c.index) { depth++; i = o.index + 1; } else { depth--; i = c.index + c[0].length; if (!depth) end = i; }
    }
    if (end < 0) break; // HTML non bilanciato: si lascia com'è (impronta completa)
    out = out.slice(0, m.index) + out.slice(end);
  }
  return out;
};
const pageText = new Map<string, string>();

const routes = listRoutes();
for (const path of routes) {
  // cleanUrls di Vercel: /servizi → servizi.html, /casi-studio/paresteta → casi-studio/paresteta.html
  const file = path === '/' ? join(DIST, 'index.html') : join(DIST, `${path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  const html = await body(path);
  pageImages.set(path, imagesOf(html));
  pageText.set(path, html);
  contentHash.set(path, createHash('sha1').update(`${getSeo(path).title}\n${getSeo(path).description}\n${stripIgnored(html)}`).digest('hex').slice(0, 16));
  writeFileSync(file, render(path, html));
}
console.log(`[prerender] HTML statico: ${ssr ? routes.length - ssrFailed : 0}/${routes.length} pagine con testo`);

// Pagine senza HTML dedicato: /admin (dashboard) e 404.html come riserva per
// indirizzi sconosciuti. Entrambe caricano l'app, che mostra la pagina giusta,
// così funzionano anche se la regola di rewrite di Vercel non si applica.
const noindex = (html: string, title: string) => html
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
  .replace(/(<meta name="robots" content=")[^"]*"/, '$1noindex, nofollow"');
writeFileSync(join(DIST, 'admin.html'), noindex(template, 'Dashboard | InLab Communication'));
writeFileSync(join(DIST, '404.html'), noindex(template, 'Pagina non trovata | InLab Communication')
  .replace('<div id="root"></div>', `<div id="root" data-404="1">${await body('/__pagina-non-trovata__')}</div>`));

// Testo di ogni articolo in /blog-data/<slug>.json: lo usa il sito quando si
// apre un articolo navigando (senza ricaricare la pagina).
mkdirSync(join(DIST, 'blog-data'), { recursive: true });
// solo slug semplici: uno slug strano salvato da dashboard non può scrivere fuori da dist
for (const p of getBlogPosts()) {
  if (/^[a-z0-9-]+$/.test(p.slug)) writeFileSync(join(DIST, 'blog-data', `${p.slug}.json`), JSON.stringify({ content: p.content }));
}

// Controllo: nessuna pagina della sitemap deve finire in un redirect di vercel.json
// (05/10: una vecchia regola mandava /gestione-social-massafra a /gestione-social).
// Le sorgenti usano la sintassi di Vercel: ":nome(a|b)" e ":nome".
{
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
  // un solo passaggio: i parametri diventano gruppi, il resto del testo resta letterale
  const lit = (t: string) => t.replace(/[.+?^${}()|[\]\\*]/g, (c) => '\\' + c);
  const toRegex = (src: string) => {
    let out = '', last = 0;
    for (const m of src.matchAll(/:\w+(?:\(([^)]*)\)|(\*))?/g)) {
      out += lit(src.slice(last, m.index)) + (m[1] !== undefined ? `(?:${m[1]})` : m[2] ? '.*' : '[^/]+');
      last = m.index! + m[0].length;
    }
    return new RegExp('^' + out + lit(src.slice(last)) + '$');
  };
  const redirects = ((vercel.redirects || []) as { source: string }[]).map((r) => ({ source: r.source, re: toRegex(r.source) }));
  const clash = routes
    .filter((p) => { const seo = getSeo(p); return !seo.noindex && seo.sitemap; })
    .flatMap((p) => redirects.filter((r) => r.re.test(p)).map((r) => `${p} ← ${r.source}`));
  if (clash.length) {
    console.error('[prerender] pagine della sitemap che vercel.json reindirizza:\n  ' + clash.join('\n  '));
    process.exit(1);
  }
}

// lastmod solo dove la data è reale: Google ignora le date che cambiano a ogni build senza
// che la pagina cambi. Articoli del blog: la loro data. Altre pagine (T3, brief SEO 30/11): la
// data del deploy in cui l'impronta del contenuto (title, description, testo) è cambiata, presa
// dal registro /lastmod-state.json del sito online. Una pagina mai vista cambiare non ha data
// (al primo deploy nessuna: si registrano solo le impronte); una pagina nuova prende la data di oggi.
type LastmodState = { pages: Record<string, { h: string; d?: string }>; rebase?: string };
const LASTMOD_SOURCE = IS_PROD ? `${SITE_URL}/lastmod-state.json` : process.env.LASTMOD_STATE_URL || '';
let lastmodBefore: LastmodState | null = null;
// L2 (audit 01/12): il primo registro parte dal riferimento di IndexNow SOLO se il registro non esiste
// (404 vero). Con un altro errore (timeout, 5xx, risposta non valida) dopo due tentativi, in produzione il
// deploy si ferma e Vercel tiene online quello precedente, con il suo registro: le date accumulate non si
// perdono mai. Uscita d'emergenza: LASTMOD_ALLOW_RESET=1 (le date ripartono dal riferimento di IndexNow).
let lastmodMissing = false;
if (LASTMOD_SOURCE) {
  const readRegistry = async (): Promise<LastmodState | 404> => {
    const x = await fetch(LASTMOD_SOURCE, { signal: AbortSignal.timeout(8000) });
    if (x.status === 404) return 404;
    if (!x.ok) throw new Error(`HTTP ${x.status}`);
    const j = await x.json() as Partial<LastmodState>;
    if (!j || !j.pages || typeof j.pages !== 'object') throw new Error('registro non valido');
    return { pages: j.pages as LastmodState['pages'], rebase: typeof j.rebase === 'string' ? j.rebase : undefined };
  };
  let lastErr = '';
  for (let attempt = 1; attempt <= 2 && !lastmodBefore && !lastmodMissing; attempt++) {
    try {
      const r = await readRegistry();
      if (r === 404) lastmodMissing = true; else lastmodBefore = r;
    } catch (e) { lastErr = (e as Error).message; }
  }
  if (lastmodMissing) console.log('[prerender] lastmod: registro non trovato (404), primo registro');
  else if (!lastmodBefore) {
    if (IS_PROD && process.env.LASTMOD_ALLOW_RESET !== '1') {
      console.error(`[prerender] lastmod: registro non letto dopo 2 tentativi (${lastErr}): build fermato per non perdere le date. Riprova il deploy; in emergenza LASTMOD_ALLOW_RESET=1.`);
      process.exit(1);
    }
    console.warn(`[prerender] lastmod: registro non letto (${lastErr}): nessuna data in questo build`);
    if (process.env.LASTMOD_ALLOW_RESET === '1') lastmodMissing = true;
  }
}
// Primo registro (SEO 30/11): come riferimento le impronte dell'ultimo invio IndexNow. Le pagine diverse
// da allora vanno online proprio con questo deploy, quindi la data di oggi è vera; le altre restano senza data.
let lastmodBaseline: Record<string, string> | null = null;
if (LASTMOD_SOURCE && lastmodMissing) {
  try {
    const r = await fetch(LASTMOD_SOURCE.replace(/lastmod-state\.json$/, 'indexnow-state.json'), { signal: AbortSignal.timeout(8000) });
    const j = r.ok ? await r.json() as { pages?: Record<string, string> } : null;
    if (j?.pages && typeof j.pages === 'object' && Object.keys(j.pages).length) lastmodBaseline = j.pages;
  } catch { /* senza riferimento: nessuna data al primo registro */ }
}
const lastmodToday = new Date().toISOString().slice(0, 10);
// Riallineamento una tantum (Direttore 07/12): un cambio di solo markup comune a molte pagine (CTA da
// pulsante a link) cambia l'impronta senza cambiare il contenuto. Al primo deploy con un nome nuovo si
// adottano le impronte nuove tenendo le date, e IndexNow non invia; dopo è innocuo. Le pagine nuove
// prendono comunque la data. Da usare solo in un deploy senza altri cambi di contenuto.
const LASTMOD_REBASE = 'cta-link-2026-12-07';
const rebasing = !!lastmodBefore && lastmodBefore.rebase !== LASTMOD_REBASE;
if (rebasing) console.log(`[prerender] lastmod: riallineamento ${LASTMOD_REBASE}: impronte nuove, date invariate`);
const lastmodNext: LastmodState = { pages: {}, rebase: LASTMOD_REBASE };
const pageLastmod = (p: string, canonical: string): string | undefined => {
  const h = contentHash.get(p) || '';
  const prev = lastmodBefore?.pages[canonical];
  // data valida solo nel formato AAAA-MM-GG e mai nel futuro
  const okDate = (d?: string) => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= lastmodToday ? d : undefined);
  const d = !lastmodBefore
    ? (lastmodBaseline && lastmodBaseline[canonical] !== h ? lastmodToday : undefined)
    : !prev ? lastmodToday : prev.h === h || rebasing ? okDate(prev.d) : lastmodToday;
  lastmodNext.pages[canonical] = d ? { h, d } : { h };
  return d;
};
const urls = routes
  .map((p) => ({ p, seo: getSeo(p) }))
  .filter(({ seo }) => !seo.noindex && seo.sitemap)
  .map(({ p, seo }) => ({ p, seo, lastmod: seo.lastmod || pageLastmod(p, seo.canonical) }))
  .map(({ p, seo, lastmod }) => `  <url>\n    <loc>${esc(seo.canonical)}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}    <changefreq>${seo.sitemap!.changefreq}</changefreq>\n    <priority>${seo.sitemap!.priority.toFixed(1)}</priority>\n${(pageImages.get(p) || []).map((u) => `    <image:image><image:loc>${esc(u)}</image:loc></image:image>\n`).join('')}  </url>`);
writeFileSync(join(DIST, 'lastmod-state.json'), JSON.stringify(lastmodNext));
const withDate = Object.values(lastmodNext.pages).filter((x) => x.d).length;
console.log(`[prerender] lastmod: ${withDate}/${Object.keys(lastmodNext.pages).length} pagine (non blog) con data${lastmodBefore ? '' : lastmodBaseline ? ' — primo registro: data solo alle pagine cambiate dall\'ultimo invio IndexNow' : ' — primo registro, nessuna data'}`);
writeFileSync(join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`);

// Bot AI scritti per nome (richiesta SEO 01/10). Un gruppo dedicato sostituisce
// "*" per quei bot, quindi ripete gli stessi Disallow: /admin e /api/ restano esclusi.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'bingbot'];
const RULES = 'Allow: /\nDisallow: /admin\nDisallow: /api/\n';
writeFileSync(join(DIST, 'robots.txt'),
  `User-agent: *\n${RULES}\n${AI_BOTS.map((b) => `User-agent: ${b}`).join('\n')}\n${RULES}\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// llms.txt (richiesta SEO 01/10): sommario in Markdown per i sistemi AI, solo
// pagine indicizzabili con indirizzo assoluto. Non va in sitemap.
const indexable = (p: string) => routes.includes(p) && !getSeo(p).noindex;
const line = (p: string, label?: string) => {
  const seo = getSeo(p);
  return `- [${label || seo.title}](${seo.canonical}): ${seo.description}`;
};
const org = organizationJsonLd() as any;
const caseRoutes = routes.filter((p) => p.startsWith('/casi-studio/'));
const today = new Date().toISOString().slice(0, 10);
const clientRoutes = routes.filter((p) => p.startsWith('/cliente/')).filter(indexable);
const clientPages = getClients().filter((c: any) => clientRoutes.includes('/cliente/' + c.id));
// Tutte le pagine servizio di una città (non solo gestione social), una riga per città
const servicesByCity = AGENCY_CITIES.map((c) => {
  const pages = SERVICES_SEO.map((s) => ({ s, p: `/${s.slug}-${citySlug(c)}` })).filter(({ p }) => indexable(p));
  return pages.length ? `- ${c}: ${pages.map(({ s, p }) => `[${s.label}](${getSeo(p).canonical})`).join(', ')}` : '';
}).filter(Boolean);
const llms = [
  `# ${org.name}`, '',
  `Ultimo aggiornamento: ${today}. Testo completo del sito: ${SITE_URL}/llms-full.txt`, '',
  '> InLab Communication è lo studio creativo con cui collaborano due liberi professionisti di Castellaneta (TA): Nicola Carpignano, social media manager, e Ilaria Gemma, fotografa. Per i progetti più ampi lavorano con una rete di altri professionisti di fiducia. Insieme seguono social, video, foto, siti e branding per attività locali e PMI.', '',
  org.disambiguatingDescription, '',
  LEGAL_NOTICE, '',
  '## Servizi', '',
  ...SERVICES_SEO.map((s) => '/' + s.slug).filter(indexable).map((p) => line(p)),
  '', '## Chi siamo', '',
  ...['/chi-siamo', ...AUTHORS.map((a) => authorPath(a.slug))].filter(indexable).map((p) => line(p)),
  '', '## Domande frequenti', '',
  `### Chi è InLab Communication?`,
  `InLab Communication è lo studio creativo con cui collaborano due liberi professionisti, Nicola Carpignano (social media manager) e Ilaria Gemma (fotografa), con sede in ${BUSINESS.street}, ${BUSINESS.postalCode} ${BUSINESS.city} (TA).`, '',
  `### Quali servizi offre?`,
  `Gestione social, video e reel, foto, Meta Ads, siti web, branding e automazioni AI.`, '',
  `### In quali zone lavora?`,
  `Nelle province di Taranto, Bari, Brindisi, Lecce, Matera e Potenza, con clienti anche fuori regione (Ferrara). Elenco completo: ${SITE_URL}/dove-lavoriamo`, '',
  ...AUTHORS.flatMap((a) => [`### Chi è ${a.name}?`, `${((a as any).facts || []).filter((f: string, i: number) => i === 0 || /EA Formazione/.test(f)).join(' ') || a.description} ${SITE_URL}${authorPath(a.slug)}`, '']),
  `### Per quali attività lavora?`,
  `Ristoranti, pasticcerie, ottiche, officine, lidi, masserie, studi dentistici, produttori e altre attività locali. Tra i clienti: ${clientPages.map((c: any) => c.name).join(', ')}.`, '',
  `### Quanto costa?`,
  `Preventivo gratuito su misura dopo un primo incontro.`, '',
  `### Come contattarla?`,
  `Dal modulo ${SITE_URL}/contatti, per email (${BUSINESS.email}) o per telefono (${BUSINESS.telephone}).`, '',
  `### Lavora a distanza?`,
  `Sì: strategia, contenuti e campagne si seguono a distanza, con incontri e riprese sul posto nelle zone vicine.`,
  '', '## Casi studio', '',
  ...['/clienti', ...caseRoutes].filter(indexable).map((p) => line(p)),
  '', '## Clienti', '',
  ...clientPages.map((c: any) => line('/cliente/' + c.id, [c.name, c.sector, c.location].filter(Boolean).join(', '))),
  '', '## Città in cui lavoriamo', '',
  `Lavoriamo con attività di ${CITIES.join(', ')}. Ogni servizio ha una pagina per città, ad esempio ${SITE_URL}/gestione-social-castellaneta. Seguiamo anche attività di ${EXTRA_AGENCY_CITIES.join(', ')}.`,
  ...Object.entries(EXTRA_SERVICE_CITIES).flatMap(([slug, cities]) => {
    const label = SERVICES_SEO.find((s) => s.slug === slug)?.label || slug;
    return cities.length ? [`${label} anche a ${cities.join(', ')}: ${cities.map((c) => `${SITE_URL}/${slug}-${citySlug(c)}`).join(', ')}.`] : [];
  }),
  ...(indexable('/dove-lavoriamo') ? [line('/dove-lavoriamo')] : []),
  '', ...AGENCY_CITIES.map(agencyPath).filter(indexable).map((p) => line(p)),
  '', '## Servizi per città', '',
  ...servicesByCity,
  '', '## Blog', '',
  ...(indexable('/blog') ? [line('/blog')] : []),
  ...getBlogPosts().map((p) => '/blog/' + p.slug).filter(indexable).map((p) => line(p)),
  '', '## Contatti', '',
  ...(indexable('/contatti') ? [line('/contatti')] : []),
  `- Email: ${BUSINESS.email}`,
  `- Telefono: ${BUSINESS.telephone}`,
  ...AUTHORS.filter((a) => a.vatID).map((a) => `- P.IVA ${a.name}: ${a.vatID}`),
  `- Sede: ${BUSINESS.street}, ${BUSINESS.postalCode} ${BUSINESS.city} (TA), ${BUSINESS.region}`, '',
].join('\n');
writeFileSync(join(DIST, 'llms.txt'), llms);

// llms-full.txt (brief SEO GEO 03/11): testo completo delle pagine principali in Markdown,
// preso dall'HTML statico appena generato, senza menu, footer, pulsanti e grafica.
const toMarkdown = (h: string) => h
  .replace(/<(nav|footer|button|svg|script|style|noscript|form)\b[\s\S]*?<\/\1>/g, '')
  .replace(/<a\b[^>]*class="skip-link"[^>]*>[\s\S]*?<\/a>/g, '')
  .replace(/<h1\b[^>]*>/g, '\n\n# ').replace(/<h2\b[^>]*>/g, '\n\n## ').replace(/<h3\b[^>]*>/g, '\n\n### ')
  .replace(/<\/h[1-3]>/g, '\n\n').replace(/<li\b[^>]*>/g, '\n- ').replace(/<(p|div|section|br)\b[^>]*>/g, '\n')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, ' ')
  .split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).join('\n')
  .replace(/^(#{1,3}) *\n+/gm, '$1 ').replace(/\n{3,}/g, '\n\n').trim();
const fullSection = (p: string) => `---\n\nURL: ${getSeo(p).canonical}\n\n${toMarkdown(pageText.get(p) || '')}`;
const blogPaths = getBlogPosts().map((p) => '/blog/' + p.slug).filter(indexable);
const mainPaths = ['/', '/servizi', ...SERVICES_SEO.map((s) => '/' + s.slug), '/chi-siamo', ...AUTHORS.map((a) => authorPath(a.slug)),
  '/clienti', ...caseRoutes, ...clientRoutes, ...AGENCY_CITIES.map(agencyPath)].filter(indexable).filter((p) => pageText.get(p));
const fullHead = `# ${org.name} — testo completo del sito\n\nUltimo aggiornamento: ${today}. Indice e pagine: ${SITE_URL}/llms.txt\n\n`;
let full = fullHead + [...mainPaths, ...blogPaths].map(fullSection).join('\n\n');
// oltre ~2 MB si tengono solo i link agli articoli (richiesta SEO)
if (full.length > 2_000_000) full = fullHead + mainPaths.map(fullSection).join('\n\n') + '\n\n---\n\n## Articoli del blog\n\n' + blogPaths.map((p) => line(p)).join('\n');
writeFileSync(join(DIST, 'llms-full.txt'), full + '\n');
console.log(`[prerender] llms-full.txt: ${(full.length / 1024).toFixed(0)} KB`);

// IndexNow (brief SEO GEO 03/11): Bing, Copilot, ChatGPT search, Yandex. Solo nel deploy
// di produzione, solo le pagine della sitemap nuove o cambiate rispetto all'ultimo invio
// (confronto con /indexnow-state.json del sito online) e al massimo un invio ogni 24 ore:
// i deploy fatti dai salvataggi della dashboard non mandano niente finché non è passato un
// giorno, e le modifiche restano in coda per l'invio successivo. Nessuna lettura Firestore.
// La chiave è pubblica per natura (public/<chiave>.txt). Non blocca mai il build.
const INDEXNOW_KEY = '1aeb8bdb2788980a01d435ec86e915b2';
const INDEXNOW_EVERY = 24 * 60 * 60 * 1000;
// `esito`: l'ultimo risultato, leggibile da /indexnow-state.json senza aprire i log di Vercel
type IndexNowState = { sentAt: number; pages: Record<string, string>; esito?: string };
const sitemapPaths = routes.filter((p) => { const seo = getSeo(p); return !seo.noindex && seo.sitemap; });
// Stessa impronta della lastmod (Direttore 03/12): solo il contenuto principale, senza menu, piè di pagina,
// «Dal blog» e link alle altre città. Così un articolo nuovo non fa rimandare tutte le pagine. Al primo deploy
// con questa impronta tutte le pagine risultano cambiate: un invio completo, una volta sola.
const current = Object.fromEntries(sitemapPaths.map((p) => [getSeo(p).canonical, contentHash.get(p) || '']));
let nextState: IndexNowState = { sentAt: 0, pages: {}, esito: `non inviato: build non di produzione (${ENV_INFO})` };
if (IS_PROD && process.env.INDEXNOW_DISABLE !== '1') {
  try {
    let before: IndexNowState = { sentAt: 0, pages: {} };
    try {
      const r = await fetch(`${SITE_URL}/indexnow-state.json`, { signal: AbortSignal.timeout(8000) });
      const j = r.ok ? await r.json() as Partial<IndexNowState> : null;
      if (j && typeof j.sentAt === 'number' && j.pages && typeof j.pages === 'object') before = { sentAt: j.sentAt, pages: j.pages };
    } catch { /* primo invio o sito non raggiungibile: si avvisano tutte le pagine */ }
    // riallineamento: impronta nuova dove IndexNow era in pari col registro lastmod (o la pagina non c'è, come gli
    // articoli); le pagine in coda (impronta diversa dal registro) restano in coda e partono al prossimo invio
    if (rebasing) before.pages = Object.fromEntries(Object.entries(before.pages).map(([u, h]) => [u, current[u] && (!lastmodBefore!.pages[u] || h === lastmodBefore!.pages[u].h) ? current[u] : h]));
    nextState = { ...before };
    const changed = Object.keys(current).filter((u) => before.pages[u] !== current[u]);
    const note = (t: string) => { nextState.esito = `${new Date().toISOString()} ${t}`; console.log(`[prerender] IndexNow: ${t}`); };
    if (!changed.length) note('nessuna pagina cambiata');
    else if (Date.now() - before.sentAt < INDEXNOW_EVERY) note(`${changed.length} pagine in coda, invio al prossimo deploy dopo 24 ore dall'ultimo`);
    else {
      const r = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: new URL(SITE_URL).host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`, urlList: changed.slice(0, 10000) }),
        signal: AbortSignal.timeout(10000),
      });
      const detail = r.ok ? '' : ` ${(await r.text().catch(() => '')).slice(0, 200)}`;
      if (r.ok) nextState = { sentAt: Date.now(), pages: current };
      note(`${changed.length} pagine inviate, risposta ${r.status}${detail}`);
    }
  } catch (e) {
    nextState.esito = `${new Date().toISOString()} non inviato: ${(e as Error).message}`;
    console.warn('[prerender] IndexNow non inviato:', (e as Error).message);
  }
}
writeFileSync(join(DIST, 'indexnow-state.json'), JSON.stringify(nextState));

console.log(`[prerender] ${routes.length} pagine, ${urls.length} URL in sitemap — dominio ${SITE_URL}`);
// il manifest serve solo qui: non va pubblicato
rmSync(join(DIST, '.vite'), { recursive: true, force: true });
}

main().catch((e) => { console.error(e); process.exit(1); });
