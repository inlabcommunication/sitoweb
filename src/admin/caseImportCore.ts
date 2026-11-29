// Parte senza React né Firebase di «Importa caso da file»: controllo del file e risoluzione dei
// riferimenti "media:nome-file" nella Libreria media. Provata a parte (docs/sviluppo/casi/).
import { BLOCK_LABELS } from '../data/caseStudies';

export const IMPORT_FORMAT = 'inlab-caso-v1';
const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const BLOCK_TYPES = Object.keys(BLOCK_LABELS);
const MEDIA_PREFIX = 'media:';

export type Media = { name: string; secure_url: string; resource_type?: string };
export type MediaRef = { where: string; name: string; url: string | null; kind: 'image' | 'video' };
export type ImportResult = { errors: string[]; caseData: any | null; media: MediaRef[] };

const isStr = (v: unknown, max = 5000) => typeof v === 'string' && v.length <= max;
const strip = (v: string) => v.trim().toLowerCase().replace(/\.[a-z0-9]{2,5}$/, '');

/** Controlla il file e sostituisce i riferimenti "media:nome" con gli indirizzi della libreria. Funzione pura (provata a parte). */
export function prepareImport(raw: unknown, existingIds: string[], library: Media[]): ImportResult {
  const errors: string[] = [];
  const media: MediaRef[] = [];
  const f = raw as any;
  if (!f || typeof f !== 'object' || f.formato !== IMPORT_FORMAT || !f.caso || typeof f.caso !== 'object') {
    return { errors: [`Il file non è un caso studio da importare (manca "formato": "${IMPORT_FORMAT}" o "caso").`], caseData: null, media };
  }
  const c = f.caso;
  // Campi della card e della testata: solo quelli previsti, testo semplice
  if (!isStr(c.id, 80) || !ID_RE.test(c.id)) errors.push('«id» mancante o non valido: solo minuscole, numeri e trattini (es. palapadel-club).');
  else if (existingIds.includes(c.id)) errors.push(`Esiste già un caso con id «${c.id}»: eliminalo o cambia l'id nel file. Nessuna modifica fatta.`);
  for (const k of ['client', 'title'] as const) if (!isStr(c[k], 200) || !c[k].trim()) errors.push(`«${k}» mancante.`);
  for (const k of ['number', 'category', 'sector', 'problem', 'result', 'cover', 'seoTitle', 'seoDescription', 'clientId'] as const)
    if (c[k] !== undefined && !isStr(c[k], 2000)) errors.push(`«${k}» deve essere un testo.`);
  if (c.hero !== undefined && (typeof c.hero !== 'object' || Array.isArray(c.hero))) errors.push('«hero» deve essere un oggetto.');
  else for (const [k, v] of Object.entries(c.hero || {})) {
    if (!['label', 'title', 'subtitle', 'intro', 'image', 'ctaLabel', 'ctaUrl'].includes(k)) errors.push(`hero: campo «${k}» non previsto.`);
    else if (!isStr(v, 2000)) errors.push(`hero.${k} deve essere un testo.`);
  }
  if (c.hero?.ctaUrl && !/^https:\/\//.test(c.hero.ctaUrl)) errors.push('hero.ctaUrl deve iniziare con https://');
  if (!Array.isArray(c.blocks) || c.blocks.length === 0) errors.push('«blocks» deve essere un elenco con almeno un blocco.');
  else c.blocks.forEach((b: any, i: number) => {
    const where = `blocco ${i + 1}`;
    if (!b || !BLOCK_TYPES.includes(b.type)) { errors.push(`${where}: tipo non valido («${b?.type}»). Tipi ammessi: ${BLOCK_TYPES.join(', ')}.`); return; }
    if (['timeline', 'checklist', 'steps', 'stats', 'reels'].includes(b.type) && (!Array.isArray(b.items) || b.items.length === 0)) errors.push(`${where} (${b.type}): «items» mancante.`);
    if (b.type === 'gallery' && (!Array.isArray(b.images) || b.images.length === 0)) errors.push(`${where} (gallery): «images» mancante.`);
    if (b.type === 'website' && !/^https:\/\//.test(b.url || '')) errors.push(`${where} (website): «url» deve iniziare con https://`);
    if (b.type === 'presentation') errors.push(`${where}: il blocco presentazione (file privato) non si importa da file; aggiungilo dalla dashboard.`);
  });
  if (errors.length) return { errors, caseData: null, media };

  // Copia pulita: solo i campi del modello; sempre BOZZA e senza città (si decidono in dashboard)
  const keep = ['id', 'number', 'client', 'title', 'category', 'sector', 'problem', 'result', 'cover', 'clientId', 'hero', 'blocks', 'seoTitle', 'seoDescription'];
  const out: any = JSON.parse(JSON.stringify(Object.fromEntries(keep.filter((k) => c[k] !== undefined).map((k) => [k, c[k]]))));
  out.published = false;
  out.locations = [];
  if (!out.hero) out.hero = {};

  // Risoluzione dei media: "media:nome-file" → indirizzo nella libreria (nome senza estensione, maiuscole indifferenti)
  const byName = new Map<string, Media>();
  for (const m of library) if (m?.name && m?.secure_url) byName.set(strip(m.name), m);
  const resolve = (value: any, where: string, kind: 'image' | 'video'): any => {
    if (typeof value !== 'string' || !value.startsWith(MEDIA_PREFIX)) return value;
    const name = value.slice(MEDIA_PREFIX.length).trim();
    const found = byName.get(strip(name));
    const ok = found && (kind === 'video' ? found.resource_type === 'video' : found.resource_type !== 'video') ? found : undefined;
    media.push({ where, name, url: ok ? ok.secure_url : null, kind });
    return ok ? ok.secure_url : '';
  };
  out.cover = resolve(out.cover, 'Copertina della card', 'image');
  out.hero.image = resolve(out.hero.image, 'Immagine della testata', 'image');
  out.blocks.forEach((b: any, i: number) => {
    const n = `Blocco ${i + 1} (${BLOCK_LABELS[b.type as keyof typeof BLOCK_LABELS]})`;
    if (b.type === 'website') b.image = resolve(b.image, `${n}: screenshot`, 'image');
    if (b.type === 'gallery') b.images = b.images.map((x: any, j: number) => resolve(x, `${n}: foto ${j + 1}`, 'image'));
    if (b.type === 'reels') b.items = b.items.map((r: any, j: number) => ({ ...r, video: resolve(r.video, `${n}: video ${j + 1}`, 'video'), cover: resolve(r.cover, `${n}: copertina ${j + 1}`, 'image') }));
  });
  // Campi rimasti senza valore: si tolgono (la dashboard li mostra vuoti)
  if (!out.cover) delete out.cover;
  if (!out.hero.image) delete out.hero.image;
  // JSON di andata e ritorno: niente valori undefined (Firestore li rifiuterebbe al Salva)
  return { errors, caseData: JSON.parse(JSON.stringify(out)), media };
}

