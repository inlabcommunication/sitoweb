// Editor delle raccolte: schede clienti ("Progetti raccontati"), casi studio a
// blocchi ("Non solo contenuti") ed esempi mostrati nelle pagine servizio.
import { useState } from 'react';
import type React from 'react';
import { Field, ImageField, CardBlock, AddBtn, SectionTitle, Note, inputStyle } from './editorUi';
import { BLOCK_LABELS, emptyBlock, type CaseBlock } from '../data/caseStudies';
import { SERVICES_SEO } from '../seo/routes';
import { ReelsList } from './ReelCoverImport';
import { getClientId } from '../lib/clientUtils';
import { SERVICE_EXAMPLES } from '../data/serviceExamples';
import { caseLinksWarning, otherItemsOf } from './caseLinks';
import { PrivateFileField } from './PrivateFileField';
import { CaseImport } from './CaseImport';
// Durante la digitazione: minuscole, niente spazi o accenti (i trattini finali restano)
const slugify = (v: string) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9-]+/g, '-').slice(0, 80);

type Props = { content: any; set: (path: string, value: any) => void };
type FieldDef = { key: string; label: string; kind?: 'text' | 'textarea' | 'image' | 'video' | 'check'; placeholder?: string; hint?: string; rows?: number;
  /** Il campo compare solo se la condizione è vera per la voce. */
  showIf?: (item: any) => boolean; getValue?: (item: any) => any };

const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));
const moved = <T,>(arr: T[], i: number, d: number) => {
  const a = clone(arr); const j = i + d;
  if (j < 0 || j >= a.length) return a;
  [a[i], a[j]] = [a[j], a[i]];
  return a;
};

// ── Sposta cliente tra "Progetti raccontati" e "Collaborazioni su misura" (richiesta di
// Nicola tramite il Direttore, 12/11). Stessi campi, stesso indirizzo /cliente/{id}: si sposta
// la scheda intera, in fondo alla sezione di destinazione, dopo una conferma. Va online con Salva.
/** Pagine servizio i cui "esempi" mostrano questo cliente (leggono solo i Progetti raccontati). */
const examplesUsing = (content: any, id: string): string[] => {
  const all: Record<string, any[]> = content.serviceExamples || SERVICE_EXAMPLES;
  return Object.entries(all).filter(([, list]) => (list || []).some((e: any) => e?.kind === 'client' && e.clientId === id)).map(([slug]) => '/' + slug);
};
// ── "Crea caso studio da questo cliente" / "Crea scheda cliente da questo caso" (Direttore 12/11,
// punto C): niente spostamento tra strutture diverse; si crea una BOZZA nell'altra sezione,
// collegata all'originale, che resta dov'è. Nessun dato perso, nessun indirizzo che cambia.
const uniqueId = (base: string, taken: Set<string>) => {
  const b = slugify(base || 'nuovo').replace(/-+$/, '') || 'nuovo';
  let id = b; let n = 2;
  while (taken.has(id)) id = `${b}-${n++}`;
  return id;
};
const cityList = (loc: string) => String(loc || '').replace(/\([^)]*\)/g, '').split(/,|\/|\s+e\s+/i).map((t) => t.trim()).filter(Boolean);
/** Bozza di caso studio a partire da una scheda cliente: solo i dati che esistono già, nessun testo inventato. */
const caseFromClient = (c: any, id: string, clientId: string) => ({
  id, client: c.name || '', title: '', number: '', category: Array.isArray(c.services) ? c.services.join(' · ') : String(c.services || ''),
  sector: c.sector || '', problem: c.summary || '', result: '', cover: c.image || '', clientId, locations: cityList(c.location),
  hero: { title: c.name || '', subtitle: '', intro: c.description || '', image: c.image || '' }, blocks: [], published: false,
});
/** Bozza di scheda cliente ("Collaborazioni su misura") a partire da un caso studio. */
const clientFromCase = (cs: any, id: string) => ({
  id, name: cs.client || '', sector: cs.sector || '', location: (cs.locations || []).join(', '), summary: cs.problem || '',
  description: cs.hero?.intro || '', services: String(cs.category || '').split('·').map((x: string) => x.trim()).filter(Boolean),
  results: cs.result ? [cs.result] : [], logo: '', image: cs.hero?.image || cs.cover || '', website: cs.hero?.ctaUrl || '', url: cs.hero?.ctaUrl || '',
  instagram: '', gallery: [], reels: [], caseStudy: cs.id, published: false,
});

const MoveBtn = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button onClick={onClick} style={{ margin: '4px 0 12px', padding: '7px 12px', background: 'rgba(205,178,255,0.06)', border: '.5px solid #cdb2ff44', borderRadius: 8, color: '#cdb2ff', fontSize: 10, letterSpacing: '.1em', textTransform: 'uppercase', cursor: 'pointer' }}>
    {label}
  </button>
);

const Select = ({ label, value, onChange, options, hint }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][]; hint?: string }) => (
  <div style={{ marginBottom: 12 }}>
    <div style={{ fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: '#666', marginBottom: 4 }}>{label}</div>
    {hint && <div style={{ fontSize: 10, color: '#555', marginBottom: 4 }}>{hint}</div>}
    <select value={value ?? ''} onChange={(e) => onChange(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
      {options.map(([v, l]) => <option key={v} value={v} style={{ background: '#111' }}>{l}</option>)}
    </select>
  </div>
);

const Check = ({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: '#aaa', marginBottom: 12, cursor: 'pointer' }}>
    <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} /> {label}
  </label>
);

const FieldFor: React.FC<{ f: FieldDef; value: any; onChange: (v: any) => void }> = ({ f, value, onChange }) =>
  f.kind === 'check' ? <Check label={f.label} value={!!value} onChange={onChange} />
  : f.kind === 'image' || f.kind === 'video'
    ? <ImageField label={f.label} value={value} type={f.kind} onChange={onChange} />
    : <Field label={f.label} value={value} onChange={onChange} multiline={f.kind === 'textarea'} rows={f.rows} placeholder={f.placeholder} hint={f.hint} />;

/** Lista di oggetti con aggiungi / elimina / riordina. */
const ObjList = ({ items = [], onChange, fields, newItem, addLabel, titleOf, extra }: {
  items: any[]; onChange: (a: any[]) => void; fields: FieldDef[]; newItem: () => any; addLabel: string; titleOf: (x: any, i: number) => string;
  /** Contenuto aggiuntivo sotto i campi di ogni voce */
  extra?: (it: any, i: number) => React.ReactNode;
}) => (
  <div style={{ marginBottom: 12 }}>
    {items.map((it, i) => (
      <CardBlock key={i} title={titleOf(it, i)} collapsed={!!titleOf(it, i).trim() && items.length > 2}
        onUp={i > 0 ? () => onChange(moved(items, i, -1)) : undefined}
        onDown={i < items.length - 1 ? () => onChange(moved(items, i, 1)) : undefined}
        onDelete={() => { const a = clone(items); a.splice(i, 1); onChange(a); }}>
        {fields.filter((f) => !f.showIf || f.showIf(it || {})).map((f) => (
          <FieldFor key={f.key} f={f} value={f.getValue ? f.getValue(it || {}) : it?.[f.key]} onChange={(v) => { const a = clone(items); a[i] = { ...a[i], [f.key]: v }; onChange(a); }} />
        ))}
        {extra?.(it || {}, i)}
      </CardBlock>
    ))}
    <AddBtn label={addLabel} onClick={() => onChange([...clone(items), newItem()])} />
  </div>
);

/** Elenco di righe di testo (una voce per riga). */
const Lines = ({ label, value = [], onChange, hint }: { label: string; value: string[]; onChange: (a: string[]) => void; hint?: string }) => (
  <Field label={label} hint={hint || 'Una voce per riga'} multiline rows={Math.min(10, Math.max(3, value.length + 1))}
    value={(value || []).join('\n')} onChange={(v: string) => onChange(v.split('\n'))} />
);

const Images = ({ label, value = [], onChange }: { label: string; value: string[]; onChange: (a: string[]) => void }) => (
  <div style={{ marginBottom: 12 }}>
    <div style={{ fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: '#666', marginBottom: 6 }}>{label}</div>
    {(value || []).map((img, i) => (
      <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}><ImageField label={`Foto ${i + 1}`} value={img} onChange={(v: string) => { const a = clone(value); a[i] = v; onChange(a); }} /></div>
        <button title="Rimuovi foto" onClick={() => { const a = clone(value); a.splice(i, 1); onChange(a); }}
          style={{ marginTop: 18, background: 'none', border: '.5px solid #3a2a2a', borderRadius: 8, color: '#ff8888', cursor: 'pointer', padding: '8px 9px', fontSize: 11 }}>✕</button>
      </div>
    ))}
    <AddBtn label="Aggiungi foto" onClick={() => onChange([...(value || []), ''])} />
  </div>
);

const REEL_FIELDS: FieldDef[] = [
  { key: 'title', label: 'Titolo del reel', placeholder: 'Es. Il cambio gomme in 30 secondi' },
  { key: 'embed', label: 'Embed Instagram del reel', kind: 'textarea', rows: 4, placeholder: '<blockquote class="instagram-media" ...> oppure https://www.instagram.com/reel/...', hint: 'Su Instagram: ··· sul reel → Incorpora → Copia codice di incorporamento. Va bene anche il solo link del reel.' },
  { key: 'showViews', label: 'Mostra visualizzazioni', kind: 'check', showIf: (r) => !!(r.embed || '').trim(), getValue: (r) => r.showViews ?? !!r.views },
  { key: 'views', label: 'Visualizzazioni', placeholder: 'Es. 1,2M', hint: 'Scrivi solo il numero: "visualizzazioni" lo aggiunge il sito (Instagram non lo passa nell\'embed)',
    showIf: (r) => !(r.embed || '').trim() || (r.showViews ?? !!r.views) },
  { key: 'video', label: 'Oppure: video MP4 dalla libreria, verticale e leggero (al posto dell\'embed)', kind: 'video', showIf: (r) => !(r.embed || '').trim(),
    hint: 'Per un video tuo, non pubblicato su Instagram. Meglio verticale 9:16 e leggero (pochi MB): parte solo quando il visitatore preme play.' },
  { key: 'cover', label: 'Copertina (facoltativa)', kind: 'image', showIf: (r) => !!(r.embed || '').trim(),
    hint: 'Immagine mostrata prima che il visitatore avvii il reel. Si importa da sola da Instagram quando incolli il reel; puoi anche caricarla a mano.' },
];
const newReel = () => ({ title: '', embed: '', showViews: false, views: '' });

// ═══════════════════════════════════════════════════════════════
// PROGETTI RACCONTATI — schede clienti
// ═══════════════════════════════════════════════════════════════

// Campi di una scheda cliente: gli stessi per "Progetti raccontati" e per gli
// "Altri clienti" (richiesta di Nicola, 05/10: schede complete come gli altri).
const ClientFields = ({ c, cases, patch }: { c: any; cases: any[]; patch: (o: any) => void }) => {
  const upd = (key: string, val: any) => patch({ [key]: val });
  return (
    <>
      <SectionTitle>Informazioni</SectionTitle>
      <Field label="Nome cliente" value={c.name} onChange={(v: string) => upd('name', v)} />
      <Field label="Indirizzo pagina (ID)" value={c.id} onChange={(v: string) => upd('id', slugify(v))}
        hint={`Pagina: /cliente/${c.id || '…'} — se lo cambi, i vecchi link smettono di funzionare`} />
      <Field label="Settore" value={c.sector} onChange={(v: string) => upd('sector', v)} placeholder="Ristorazione, beauty, hospitality..." />
      <Field label="Località" value={c.location} onChange={(v: string) => upd('location', v)} placeholder="Castellaneta (TA)" />
      <Field label="Riassunto (card e inizio pagina)" value={c.summary} onChange={(v: string) => upd('summary', v)} multiline rows={2} />
      <Field label="Descrizione della scheda" value={c.description} onChange={(v: string) => upd('description', v)} multiline rows={4} />
      <Field label="Servizi (separati da virgola)" value={Array.isArray(c.services) ? c.services.join(', ') : c.services || ''} onChange={(v: string) => upd('services', v.split(',').map((s) => s.trim()).filter(Boolean))} placeholder="Gestione Social, Reels, Branding" />
      <Lines label="Risultati" value={c.results || []} onChange={(a) => upd('results', a)} />
      <Select label="Caso studio collegato" value={c.caseStudy || ''} onChange={(v) => upd('caseStudy', v)}
        options={[['', '— Nessuno —'], ...cases.map((x: any) => [x.id, x.client] as [string, string])]} />

      <SectionTitle>Immagini</SectionTitle>
      <ImageField label="Logo" value={c.logo} onChange={(v: string) => upd('logo', v)} />
      <ImageField label="Immagine hero (sfondo in alto nella scheda)" value={c.image} onChange={(v: string) => upd('image', v)} />
      <Images label="Foto (galleria)" value={c.gallery || []} onChange={(a) => upd('gallery', a)} />

      <SectionTitle>Reel</SectionTitle>
      <Note>Incolla il codice di incorporamento del reel (su Instagram: ··· → Incorpora) oppure il suo link: il reel si guarda direttamente sul sito.</Note>
      <ReelsList List={ObjList} items={c.reels || []} onChange={(a) => upd('reels', a)} fields={REEL_FIELDS} newItem={newReel} addLabel="Aggiungi reel"
        titleOf={(r, j) => r.title || `Reel ${j + 1}`} />

      <SectionTitle>Contatti e link</SectionTitle>
      <Field label="Sito web" value={c.website || c.url} onChange={(v: string) => patch({ website: v, url: v })} placeholder="https://..." />
      <Field label="Instagram" value={c.instagram} onChange={(v: string) => upd('instagram', v)} placeholder="https://instagram.com/..." />
      <Field label="Facebook" value={c.facebook} onChange={(v: string) => upd('facebook', v)} placeholder="https://facebook.com/..." />
      <Field label="TikTok" value={c.tiktok} onChange={(v: string) => upd('tiktok', v)} placeholder="https://tiktok.com/@..." />
      <Field label="Telefono" value={c.phone} onChange={(v: string) => upd('phone', v)} placeholder="+39 ..." />
      <Field label="Indirizzo" value={c.address} onChange={(v: string) => upd('address', v)} placeholder="Via ..., Città (TA)" />
    </>
  );
};

export const ClientsEditor = ({ content, set }: Props) => {
  const items: any[] = content.clients?.items || [];
  const cases: any[] = content.cases?.items || [];
  const patch = (i: number, o: any) => { const a = clone(items); a[i] = { ...a[i], ...o }; set('clients.items', a); };
  const homeIds: string[] | undefined = Array.isArray(content.clients?.homeIds) ? content.clients.homeIds : undefined;

  return (
    <div>
      <SectionTitle>Progetti raccontati — schede clienti</SectionTitle>
      <Note>Le schede compaiono in Casi studio e nelle pagine dei servizi; ognuna ha la sua pagina (/cliente/…). Usa le frecce per cambiare l'ordine. Le modifiche vanno online con <b>Salva</b>.</Note>

      <SectionTitle>Loghi in home</SectionTitle>
      <Note>In home compaiono solo i loghi, uno accanto all'altro (da 6 in su scorrono). Spunta i clienti da mostrare: servono il logo caricato nella scheda. {homeIds ? '' : 'Finché non ne scegli nessuno, compaiono tutti quelli con il logo.'}</Note>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '0 12px', marginBottom: 18 }}>
        {items.map((c, i) => (
          <label key={c.id || i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: c.logo ? '#aaa' : '#555', marginBottom: 8, cursor: c.logo ? 'pointer' : 'not-allowed' }}
            title={c.logo ? '' : 'Carica prima il logo nella scheda'}>
            <input type="checkbox" disabled={!c.logo}
              checked={!!c.logo && (homeIds ? homeIds.includes(c.id) : true)}
              onChange={(e) => {
                const current = homeIds ?? items.filter((x) => x.logo).map((x) => x.id);
                set('clients.homeIds', e.target.checked ? [...new Set([...current, c.id])] : current.filter((id: string) => id !== c.id));
              }} />
            {c.name}{!c.logo && ' (senza logo)'}
          </label>
        ))}
      </div>
      {items.map((c, i) => (
        <CardBlock key={c.id || i} title={c.name || 'Nuovo cliente'} collapsed
          confirmDelete={`Eliminare la scheda "${c.name}"? Dopo il salvataggio non sarà più visibile sul sito.`}
          onUp={i > 0 ? () => set('clients.items', moved(items, i, -1)) : undefined}
          onDown={i < items.length - 1 ? () => set('clients.items', moved(items, i, 1)) : undefined}
          onDelete={() => { const a = clone(items); a.splice(i, 1); set('clients.items', a); }}>
          <MoveBtn label='Sposta in "Collaborazioni su misura"' onClick={() => {
            const id = getClientId(c, i);
            const others = otherItemsOf(content);
            if (others.some((x: any, j: number) => getClientId(x, j) === id)) { alert(`In "Collaborazioni su misura" c'è già un cliente con l'indirizzo /cliente/${id}: cambia prima l'indirizzo di uno dei due.`); return; }
            // La home non deve cambiare (regola di Nicola, Direttore 12/11): un cliente il cui logo è
            // nella striscia della home per ora non si sposta (la striscia mostra solo i Progetti raccontati)
            const inHome = !!c.logo && (homeIds ? homeIds.includes(id) : true);
            if (inHome) { alert(`Il logo di "${c.name}" è nella striscia della home: spostandolo la home cambierebbe. Per ora non si può spostare (la decisione sulla home è in attesa di Nicola). ${homeIds ? 'Puoi togliere la spunta in "Loghi in home" e poi spostarlo.' : ''}`.trim()); return; }
            const refs = examplesUsing(content, id);
            const msg = [`Spostare "${c.name}" in "Collaborazioni su misura"?`, '',
              `- Va in fondo a quella sezione con tutti i suoi dati; la pagina /cliente/${id} resta uguale e resta su Google.`,
              ...(refs.length ? [`- È negli esempi di ${refs.join(', ')}: lì non comparirà più finché non cambi l'esempio.`] : []),
              '', 'La modifica va online quando premi Salva.'].join('\n');
            if (!confirm(msg)) return;
            const a = clone(items); const [x] = a.splice(i, 1);
            set('clients.items', a);
            set('otherClients.items', [...clone(others), { ...x, id, published: true }]);
            if (homeIds) set('clients.homeIds', homeIds.filter((h) => h !== id));
          }} />
          <MoveBtn label="Crea caso studio da questo cliente" onClick={() => {
            const allCases: any[] = content.cases?.items || [];
            const caseId = uniqueId(getClientId(c, i), new Set(allCases.map((x: any) => x.id)));
            if (!confirm(`Creare una bozza di caso studio per "${c.name}"?\n\n- Va in fondo a "Non solo contenuti" come BOZZA (non visibile sul sito finché non spunti "Pubblica").\n- Prende nome, settore, località, servizi, riassunto e immagine dalla scheda; il resto lo completi tu.\n- La scheda cliente resta dov'è e viene collegata al caso.\n\nLa modifica va online quando premi Salva.`)) return;
            set('cases.items', [...clone(allCases), caseFromClient(c, caseId, getClientId(c, i))]);
            patch(i, { caseStudy: caseId });
          }} />
          <ClientFields c={c} cases={cases} patch={(o) => patch(i, o)} />
        </CardBlock>
      ))}
      <AddBtn label="Aggiungi cliente" onClick={() => set('clients.items', [...clone(items), {
        id: `cliente-${Date.now().toString(36)}`, name: 'Nuovo cliente', sector: '', location: '', summary: '', description: '',
        services: [], results: [], logo: '', image: '', website: '', url: '', instagram: '', gallery: [], reels: [],
      }])} />
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// NON SOLO CONTENUTI — casi studio a blocchi
// ═══════════════════════════════════════════════════════════════

const TITLE_FIELDS: FieldDef[] = [
  { key: 'tag', label: 'Etichetta piccola', placeholder: 'Es. Obiettivo' },
  { key: 'title', label: 'Titolo (prima riga)' },
  { key: 'titleAccent', label: 'Titolo (seconda riga, in evidenza)' },
];

const BlockFields = ({ b, onChange, clientName, caseId }: { b: CaseBlock; onChange: (b: CaseBlock) => void; clientName: string; caseId: string }) => {
  const u = (k: string, v: any) => onChange({ ...(b as any), [k]: v });
  const titles = TITLE_FIELDS.map((f) => <FieldFor key={f.key} f={f} value={(b as any)[f.key]} onChange={(v) => u(f.key, v)} />);
  switch (b.type) {
    case 'text': return <>{titles}
      <Field label="Testo" value={b.body} onChange={(v: string) => u('body', v)} multiline rows={5} />
      <Field label="Riquadro evidenziato: titolo (facoltativo)" value={b.boxTitle} onChange={(v: string) => u('boxTitle', v)} placeholder="Es. Strategia" />
      <Field label="Riquadro evidenziato: testo" value={b.boxBody} onChange={(v: string) => u('boxBody', v)} multiline rows={3} /></>;
    case 'timeline': return <>{titles}
      <ObjList items={b.items} onChange={(a) => u('items', a)} addLabel="Aggiungi fase" newItem={() => ({ title: '', desc: '' })} titleOf={(x, i) => x.title || `Fase ${i + 1}`}
        fields={[{ key: 'title', label: 'Titolo fase' }, { key: 'desc', label: 'Descrizione', kind: 'textarea' }]} /></>;
    case 'steps': return <>{titles}
      <Field label="Testo introduttivo" value={b.body} onChange={(v: string) => u('body', v)} multiline rows={3} />
      <ObjList items={b.items} onChange={(a) => u('items', a)} addLabel="Aggiungi step" newItem={() => ({ title: '', desc: '' })} titleOf={(x, i) => x.title || `Step ${i + 1}`}
        fields={[{ key: 'title', label: 'Titolo step' }, { key: 'desc', label: 'Descrizione', kind: 'textarea' }]} /></>;
    case 'checklist': return <>{titles}
      <Lines label="Voci" value={b.items} onChange={(a) => u('items', a)} />
      <Check label="Mostra come elenco numerato (01, 02…)" value={!!b.numbered} onChange={(v) => u('numbered', v)} /></>;
    case 'website': return <>{titles}
      <Field label="Testo" value={b.body} onChange={(v: string) => u('body', v)} multiline rows={4} />
      <Field label="Indirizzo del sito" value={b.url} onChange={(v: string) => u('url', v)} placeholder="https://..." />
      <ImageField label="Screenshot (facoltativo, altrimenti generato in automatico)" value={b.image} onChange={(v: string) => u('image', v)} />
      <Field label="Testo del bottone (facoltativo)" value={b.cta} onChange={(v: string) => u('cta', v)} placeholder="Visita il sito" hint="Per una web app, per esempio: Apri l'app. Il link si apre in una nuova scheda." />
      <ObjList items={b.pages || []} onChange={(a) => u('pages', a)} addLabel="Aggiungi pagina del sito" newItem={() => ({ url: 'https://', label: '', text: '' })} titleOf={(x, i) => x.label || `Pagina ${i + 1}`}
        fields={[{ key: 'label', label: 'Nome pagina' }, { key: 'url', label: 'Indirizzo pagina' }, { key: 'text', label: 'Descrizione', kind: 'textarea' }]} /></>;
    case 'stats': return <>{titles}
      <Field label="Testo" value={b.body} onChange={(v: string) => u('body', v)} multiline rows={3} />
      <ObjList items={b.items} onChange={(a) => u('items', a)} addLabel="Aggiungi numero" newItem={() => ({ value: '', label: '' })} titleOf={(x, i) => [x.value, x.label].filter(Boolean).join(' — ') || `Numero ${i + 1}`}
        fields={[{ key: 'value', label: 'Valore', hint: 'Es. 200+ (i numeri si animano), ★ 4.9, +35%' }, { key: 'label', label: 'Descrizione' }]} />
      <Field label="Nota sotto i numeri (facoltativa)" value={b.note} onChange={(v: string) => u('note', v)} placeholder="Es. Dati Meta Business Suite, gen–giu 2026" /></>;
    case 'reels': return <>{titles}
      <ReelsList List={ObjList} items={b.items} onChange={(a) => u('items', a)} fields={REEL_FIELDS} newItem={newReel} addLabel="Aggiungi reel" titleOf={(r, j) => r.title || `Reel ${j + 1}`} /></>;
    case 'gallery': return <>{titles}
      <Images label={`Foto — ${clientName}`} value={b.images} onChange={(a) => u('images', a)} /></>;
    case 'presentation': return <>
      <Check label="Mostra sul sito (solo dopo il consenso del cliente: il caso Paresteta è già pubblicato)" value={b.published === true} onChange={(v) => u('published', v)} />
      {titles}
      <Field label="Testo" value={b.body} onChange={(v: string) => u('body', v)} multiline rows={4} hint="Presentala come piano o proposta, non come risultato ottenuto." />
      <ObjList items={b.slides || []} onChange={(a) => u('slides', a)} addLabel="Aggiungi slide" newItem={() => ({ image: '', alt: '', caption: '' })} titleOf={(x, i) => `Slide ${i + 1}${x.caption ? ` — ${x.caption}` : ''}`}
        fields={[{ key: 'image', label: 'Immagine della slide (16:9)', kind: 'image' }, { key: 'alt', label: 'Testo alternativo', hint: '8-15 parole: cosa mostra la slide (per chi non vede le immagini e per Google)' }, { key: 'caption', label: 'Didascalia (facoltativa)', placeholder: 'Es. Visual di concept del piano' }]} />
      <Field label="Testo del pulsante" value={b.cta} onChange={(v: string) => u('cta', v)} placeholder="Scarica la presentazione" />
      <PrivateFileField value={b.file} onChange={(v) => u('file', v)} caseId={caseId} /></>;
    case 'quote': return <>
      <Field label="Citazione / recensione" value={b.text} onChange={(v: string) => u('text', v)} multiline rows={3} />
      <Field label="Autore" value={b.author} onChange={(v: string) => u('author', v)} placeholder="Es. Dott. Francesco Ricciardi" /></>;
  }
};

export const CasesEditor = ({ content, set }: Props) => {
  const items: any[] = content.cases?.items || [];
  const clients: any[] = content.clients?.items || [];
  const [addType, setAddType] = useState<Record<number, CaseBlock['type']>>({});
  const updCase = (i: number, patch: any) => { const a = clone(items); a[i] = { ...a[i], ...patch }; set('cases.items', a); };
  const updHero = (i: number, k: string, v: string) => updCase(i, { hero: { ...(items[i].hero || {}), [k]: v } });
  const setBlocks = (i: number, blocks: CaseBlock[]) => updCase(i, { blocks });

  return (
    <div>
      <SectionTitle>Non solo contenuti — casi studio</SectionTitle>
      <Note>Ogni caso studio ha una <b>card</b> (nell'elenco) e una <b>pagina</b> fatta di blocchi: aggiungi solo quelli che ti servono (testo, fasi, sito web, numeri, reel, foto, citazione) e ordinali con le frecce. La pagina mostra solo i blocchi compilati.</Note>
      <CaseImport existingIds={items.map((c: any) => c.id)} onAdd={(c) => set('cases.items', [...clone(items), c])} />
      {items.map((cs, i) => (
        <CardBlock key={cs.id || i} title={cs.client || 'Nuovo caso studio'} collapsed accent
          confirmDelete={`Eliminare il caso studio "${cs.client}"?${(() => { const w = caseLinksWarning(content, cs.id, 'senza il caso'); return w ? `\n\n${w}` : ''; })()}`}
          onUp={i > 0 ? () => set('cases.items', moved(items, i, -1)) : undefined}
          onDown={i < items.length - 1 ? () => set('cases.items', moved(items, i, 1)) : undefined}
          onDelete={() => { const a = clone(items); a.splice(i, 1); set('cases.items', a); }}>

          <SectionTitle>Pubblicazione</SectionTitle>
          <Check label={`Pubblica il caso studio (pagina /casi-studio/${cs.id || '…'})`} value={cs.published !== false} onChange={(v) => {
            const warn = v ? null : caseLinksWarning(content, cs.id, 'con il caso in bozza');
            if (warn && !confirm(`Mettere in bozza il caso "${cs.client}"?\n\n${warn}\nLa modifica va online quando premi Salva.`)) return;
            updCase(i, { published: v });
          }} />
          <Note>{cs.published === false ? 'Bozza: il caso non compare sul sito (né in elenco, né nelle pagine città, né su Google) finché non spunti "Pubblica".' : 'Pubblicato: compare in "Non solo contenuti" e ha la sua pagina.'}</Note>
          <MoveBtn label='Crea scheda cliente da questo caso' onClick={() => {
            const others = otherItemsOf(content);
            const taken = new Set<string>([...clients.map((x: any, j: number) => getClientId(x, j)), ...others.map((x: any, j: number) => getClientId(x, j))]);
            const newId = uniqueId(cs.client || cs.id, taken);
            if (!confirm(`Creare una scheda cliente per "${cs.client}"?\n\n- Va in fondo a "Collaborazioni su misura" come BOZZA (pagina /cliente/${newId} fuori da Google finché non spunti "Pubblica").\n- Prende nome, settore, località, categorie, problema e immagine dal caso; logo e altri campi li completi tu.\n- Il caso studio resta dov'è e la scheda viene collegata al caso.\n\nLa modifica va online quando premi Salva.`)) return;
            set('otherClients.items', [...clone(others), clientFromCase(cs, newId)]);
          }} />
          <SectionTitle>Card nell'elenco</SectionTitle>
          <Field label="Cliente / nome progetto" value={cs.client} onChange={(v: string) => updCase(i, { client: v })} />
          <Field label="Indirizzo pagina (ID)" value={cs.id} onChange={(v: string) => updCase(i, { id: slugify(v) })} hint={`Pagina: /casi-studio/${cs.id || '…'}`} />
          <Field label="Numero" value={cs.number} onChange={(v: string) => updCase(i, { number: v })} placeholder="03" />
          <Field label="Titolo" value={cs.title} onChange={(v: string) => updCase(i, { title: v })} />
          <Field label="Categorie" value={cs.category} onChange={(v: string) => updCase(i, { category: v })} placeholder="Sito web · Lead generation · Social" />
          <Field label="Il problema" value={cs.problem} onChange={(v: string) => updCase(i, { problem: v })} multiline rows={2} />
          <Field label="Il risultato" value={cs.result} onChange={(v: string) => updCase(i, { result: v })} multiline rows={2} />
          <Field label="Città in cui è presente (separate da virgola)" value={(cs.locations || []).join(', ')} onChange={(v: string) => updCase(i, { locations: v.split(',').map((t) => t.trim()).filter(Boolean) })}
            hint="Il caso studio compare nella sezione 'I nostri lavori a…' delle pagine locali di queste città" placeholder="Palagianello, Palagiano" />
          <Select label="Scheda cliente collegata" value={cs.clientId || ''} onChange={(v) => updCase(i, { clientId: v })}
            options={[['', '— Nessuna —'], ...clients.map((c: any) => [c.id, c.name] as [string, string])]} />

          <SectionTitle>Apertura della pagina</SectionTitle>
          <Field label="Etichetta" value={cs.hero?.label} onChange={(v: string) => updHero(i, 'label', v)} placeholder="Caso 03 — Social · Video" />
          <Field label="Titolo grande" value={cs.hero?.title} onChange={(v: string) => updHero(i, 'title', v)} multiline rows={2} hint="Vai a capo per spezzare il titolo su due righe" />
          <Field label="Sottotitolo (corsivo lilla)" value={cs.hero?.subtitle} onChange={(v: string) => updHero(i, 'subtitle', v)} />
          <Field label="Introduzione" value={cs.hero?.intro} onChange={(v: string) => updHero(i, 'intro', v)} multiline rows={3} />
          <ImageField label="Immagine di sfondo (facoltativa)" value={cs.hero?.image} onChange={(v: string) => updHero(i, 'image', v)} />
          <Field label="Pulsante: testo (facoltativo)" value={cs.hero?.ctaLabel} onChange={(v: string) => updHero(i, 'ctaLabel', v)} placeholder="Visita il sito" />
          <Field label="Pulsante: link" value={cs.hero?.ctaUrl} onChange={(v: string) => updHero(i, 'ctaUrl', v)} placeholder="https://..." />

          <SectionTitle>Blocchi della pagina</SectionTitle>
          {(cs.blocks || []).map((b: CaseBlock, j: number) => (
            <CardBlock key={j} title={`${j + 1}. ${BLOCK_LABELS[b.type]}${(b as any).tag ? ` — ${(b as any).tag}` : ''}`} collapsed
              confirmDelete="Eliminare questo blocco?"
              onUp={j > 0 ? () => setBlocks(i, moved(cs.blocks, j, -1)) : undefined}
              onDown={j < cs.blocks.length - 1 ? () => setBlocks(i, moved(cs.blocks, j, 1)) : undefined}
              onDelete={() => { const a = clone(cs.blocks); a.splice(j, 1); setBlocks(i, a); }}>
              <BlockFields b={b} clientName={cs.client} caseId={cs.id} onChange={(nb) => { const a = clone(cs.blocks); a[j] = nb; setBlocks(i, a); }} />
            </CardBlock>
          ))}
          <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
            <select value={addType[i] || 'text'} onChange={(e) => setAddType((s) => ({ ...s, [i]: e.target.value as CaseBlock['type'] }))} style={{ ...inputStyle, flex: 1 }}>
              {Object.entries(BLOCK_LABELS).map(([k, l]) => <option key={k} value={k} style={{ background: '#111' }}>{l}</option>)}
            </select>
            <button onClick={() => setBlocks(i, [...clone(cs.blocks || []), emptyBlock(addType[i] || 'text')])}
              style={{ padding: '0 14px', background: 'rgba(205,178,255,0.1)', border: '.5px solid #cdb2ff44', borderRadius: 8, color: '#cdb2ff', cursor: 'pointer', fontSize: 11, whiteSpace: 'nowrap' }}>+ Aggiungi blocco</button>
          </div>

          <SectionTitle>SEO (facoltativa)</SectionTitle>
          <Field label="Titolo per Google" value={cs.seoTitle} onChange={(v: string) => updCase(i, { seoTitle: v })} placeholder={`${cs.client}: ${cs.title}`} />
          <Field label="Descrizione per Google" value={cs.seoDescription} onChange={(v: string) => updCase(i, { seoDescription: v })} multiline rows={2} placeholder={cs.problem} />
        </CardBlock>
      ))}
      <AddBtn label="Aggiungi caso studio" onClick={() => set('cases.items', [...clone(items), {
        id: `caso-${Date.now().toString(36)}`, number: String(items.length + 1).padStart(2, '0'), client: 'Nuovo caso studio', title: '', category: '', problem: '', result: '',
        hero: {}, blocks: [emptyBlock('text'), emptyBlock('stats')],
      }])} />
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// SERVIZI — esempi per servizio
// ═══════════════════════════════════════════════════════════════

export const ServiceExamplesEditor = ({ content, set }: Props) => {
  const [slug, setSlug] = useState(SERVICES_SEO[0].slug);
  const all: Record<string, any[]> = content.serviceExamples || {};
  const items: any[] = all[slug] || [];
  const clients: any[] = content.clients?.items || [];
  const cases: any[] = content.cases?.items || [];
  const save = (a: any[]) => set('serviceExamples', { ...clone(all), [slug]: a });
  const upd = (i: number, patch: any) => { const a = clone(items); a[i] = { ...a[i], ...patch }; save(a); };
  const titleOf = (e: any) => e.kind === 'site' ? (e.title || e.url || 'Sito / web app')
    : e.kind === 'client' ? `Cliente: ${clients.find((c) => c.id === e.clientId)?.name || '—'}`
    : `Caso studio: ${cases.find((c) => c.id === e.caseId)?.client || '—'}`;

  return (
    <div>
      <SectionTitle>Esempi nelle pagine servizio</SectionTitle>
      <Note>Scegli il servizio e aggiungi i lavori da mostrare in fondo alla sua pagina (sezione "Esempi reali"): un <b>sito o web app</b> con anteprima, una <b>scheda cliente</b> o un <b>caso studio</b>.</Note>
      <Select label="Servizio" value={slug} onChange={setSlug} options={SERVICES_SEO.map((s) => [s.slug, `${s.label} (${(all[s.slug] || []).length})`] as [string, string])} />
      {items.map((e, i) => (
        <CardBlock key={`${slug}-${i}`} title={titleOf(e)}
          onUp={i > 0 ? () => save(moved(items, i, -1)) : undefined}
          onDown={i < items.length - 1 ? () => save(moved(items, i, 1)) : undefined}
          onDelete={() => { const a = clone(items); a.splice(i, 1); save(a); }}>
          <Select label="Tipo" value={e.kind} onChange={(v) => upd(i, v === 'site' ? { kind: v, title: e.title || '', url: e.url || 'https://', desc: e.desc || '' } : v === 'client' ? { kind: v, clientId: e.clientId || clients[0]?.id } : { kind: v, caseId: e.caseId || cases[0]?.id, title: e.title || '', desc: e.desc || '' })}
            options={[['site', 'Sito web / web app'], ['client', 'Scheda cliente'], ['case', 'Caso studio']]} />
          {e.kind === 'site' && <>
            <Field label="Titolo" value={e.title} onChange={(v: string) => upd(i, { title: v })} placeholder="Es. Pala Padel — web app dei campionati" />
            <Field label="Indirizzo" value={e.url} onChange={(v: string) => upd(i, { url: v })} placeholder="https://..." />
            <Field label="Descrizione" value={e.desc} onChange={(v: string) => upd(i, { desc: v })} multiline rows={3} />
            <Field label="Etichette (separate da virgola)" value={(e.tags || []).join(', ')} onChange={(v: string) => upd(i, { tags: v.split(',').map((t) => t.trim()).filter(Boolean) })} placeholder="Web app, Campionati" />
            <ImageField label="Screenshot (facoltativo, altrimenti generato in automatico)" value={e.image} onChange={(v: string) => upd(i, { image: v })} />
            <Select label="Caso studio collegato" value={e.caseStudy || ''} onChange={(v) => upd(i, { caseStudy: v || undefined })}
              options={[['', '— Nessuno —'], ...cases.map((c: any) => [c.id, c.client] as [string, string])]} />
          </>}
          {e.kind === 'client' && (
            <Select label="Cliente" value={e.clientId || ''} onChange={(v) => upd(i, { clientId: v })} options={clients.map((c: any) => [c.id, c.name] as [string, string])} />
          )}
          {e.kind === 'case' && <>
            <Select label="Caso studio" value={e.caseId || ''} onChange={(v) => upd(i, { caseId: v })} options={cases.map((c: any) => [c.id, c.client] as [string, string])} />
            <Field label="Titolo sulla card" value={e.title} onChange={(v: string) => upd(i, { title: v })} />
            <Field label="Descrizione sulla card" value={e.desc} onChange={(v: string) => upd(i, { desc: v })} multiline rows={2} />
          </>}
        </CardBlock>
      ))}
      <AddBtn label="Aggiungi esempio" onClick={() => save([...clone(items), { kind: 'site', title: '', url: 'https://', desc: '', tags: [] }])} />
    </div>
  );
};

// "Altri clienti" della pagina /clienti: brand seguiti per un servizio
// specifico, ognuno con la sua scheda (richieste di Nicola, 05/10 e 07/10).
export const OtherClientsEditor = ({ content, set }: Props) => {
  const d = content.otherClients || {};
  const items: any[] = d.items || [];
  const cases: any[] = content.cases?.items || [];
  const mainIds = new Set((content.clients?.items || []).map((x: any, i: number) => getClientId(x, i)));
  const patch = (i: number, o: any) => { const a = clone(items); a[i] = { ...a[i], ...o }; set('otherClients.items', a); };
  return (
    <div>
      <SectionTitle>Altri clienti — collaborazioni su un servizio</SectionTitle>
      <Note>Compaiono nella pagina <b>/clienti</b>, sotto "Non solo contenuti", come riquadri: logo (o immagine hero), nome, settore, località e riassunto; senza immagine il riquadro mostra il nome su fondo colorato. Ogni scheda ha <b>gli stessi campi dei clienti di "Progetti raccontati"</b>. Ogni riquadro apre già la sua pagina <b>/cliente/…</b>, anche se la scheda è vuota; finché non spunti <b>Pubblica la scheda</b> (con il riassunto compilato) la pagina resta fuori da Google e dalla sitemap. Solo informazioni già pubbliche, nessun dato personale. Le modifiche vanno online con <b>Salva</b>.</Note>
      <Field label="Etichetta" value={d.label} onChange={(v: string) => set('otherClients.label', v)} placeholder="Altri clienti" />
      <Field label="Titolo" value={d.title} onChange={(v: string) => set('otherClients.title', v)} placeholder="Collaborazioni" />
      <Field label="Titolo (parte in contorno)" value={d.accent} onChange={(v: string) => set('otherClients.accent', v)} placeholder="su misura." />
      <Field label="Testo" value={d.text} onChange={(v: string) => set('otherClients.text', v)} multiline rows={3} />
      {items.map((c, i) => {
        const id = getClientId(c, i);
        const clash = mainIds.has(id);
        const ready = !!String(c.name || '').trim() && !!String(c.summary || '').trim();
        const live = c.published === true && ready && !clash;
        return (
          <CardBlock key={c.id || i} title={`${c.name || 'Nuovo cliente'}${live ? '' : ' (bozza, non su Google)'}`} collapsed
            confirmDelete={`Eliminare "${c.name}"? Dopo il salvataggio non sarà più visibile sul sito.`}
            onUp={i > 0 ? () => set('otherClients.items', moved(items, i, -1)) : undefined}
            onDown={i < items.length - 1 ? () => set('otherClients.items', moved(items, i, 1)) : undefined}
            onDelete={() => { const a = clone(items); a.splice(i, 1); set('otherClients.items', a); }}>
            <MoveBtn label='Sposta in "Progetti raccontati"' onClick={() => {
              const main: any[] = content.clients?.items || [];
              if (clash) { alert(`In "Progetti raccontati" c'è già un cliente con l'indirizzo /cliente/${id}: cambia prima l'indirizzo di uno dei due.`); return; }
              const homeIds: string[] | undefined = Array.isArray(content.clients?.homeIds) ? content.clients.homeIds : undefined;
              const msg = [`Spostare "${c.name}" in "Progetti raccontati"?`, '',
                `- Va in fondo a quella sezione con tutti i suoi dati; la pagina /cliente/${id} resta uguale.`,
                ...(!live ? ['- Oggi è una bozza fuori da Google: nei Progetti raccontati la scheda è sempre pubblica e va su Google.' + (ready ? '' : ' Manca anche il riassunto: compilalo prima di salvare.')] : []),
                '- La striscia dei loghi in home resta com\'è oggi.',
                '', 'La modifica va online quando premi Salva.'].join('\n');
              if (!confirm(msg)) return;
              const a = clone(items); const [x] = a.splice(i, 1);
              set('otherClients.items', a);
              // Home invariata: se oggi la home mostra tutti i loghi (nessuna scelta salvata), si salva
              // quella scelta così com'è, prima di aggiungere il nuovo cliente, che quindi non entra in home
              if (!homeIds) set('clients.homeIds', main.filter((m: any) => m.logo).map((m: any, j: number) => getClientId(m, j)));
              set('clients.items', [...clone(main), { ...x, id }]);
            }} />
            <MoveBtn label="Crea caso studio da questo cliente" onClick={() => {
              const caseId = uniqueId(id, new Set(cases.map((x: any) => x.id)));
              if (!confirm(`Creare una bozza di caso studio per "${c.name}"?\n\n- Va in fondo a "Non solo contenuti" come BOZZA (non visibile sul sito finché non spunti "Pubblica").\n- Prende nome, settore, località, servizi, riassunto e immagine dalla scheda; il resto lo completi tu.\n- La scheda cliente resta dov'è e viene collegata al caso.\n\nLa modifica va online quando premi Salva.`)) return;
              set('cases.items', [...clone(cases), caseFromClient(c, caseId, id)]);
              patch(i, { caseStudy: caseId });
            }} />
            <SectionTitle>Pubblicazione</SectionTitle>
            <Check label={`Pubblica la scheda su Google (pagina /cliente/${id})`} value={c.published === true} onChange={(v) => patch(i, { published: v })} />
            <Note>{clash ? `L'indirizzo /cliente/${id} è già usato da un cliente di "Progetti raccontati": cambia "Indirizzo pagina (ID)" qui sotto.`
              : !ready ? `La pagina /cliente/${id} è online ma fuori da Google: per pubblicarla serve almeno il riassunto (anche se la spunta è attiva).`
              : live ? `Pubblicata: la pagina /cliente/${id} è online e su Google.` : `Bozza: la pagina /cliente/${id} è online ma fuori da Google e dalla sitemap.`}</Note>
            <ClientFields c={c} cases={cases} patch={(o) => patch(i, o)} />
          </CardBlock>
        );
      })}
      <AddBtn label="Aggiungi cliente" onClick={() => set('otherClients.items', [...clone(items), {
        id: `cliente-${Date.now().toString(36)}`, name: 'Nuovo cliente', sector: '', location: '', summary: '', description: '',
        services: [], results: [], logo: '', image: '', website: '', url: '', instagram: '', gallery: [], reels: [], published: false,
      }])} />
    </div>
  );
};

// Attività senza scheda cliente per /dove-lavoriamo: niente nomi (regola di
// Nicola, brief SEO 03/10), solo città, settore e servizi.
export const AreasEditor = ({ content, set }: Props) => (
  <div>
    <SectionTitle>Dove lavoriamo — attività senza scheda</SectionTitle>
    <Note>Queste righe compaiono nella pagina <b>/dove-lavoriamo</b> insieme alle schede clienti. <b>Non scrivere il nome dell'attività</b>: solo città, settore e servizi (es. Ferrara — ristorante — gestione social). Il numero di attività per città si aggiorna da solo.</Note>
    <ObjList items={content.areas?.items || []} onChange={(a) => set('areas.items', a)} addLabel="Aggiungi attività"
      newItem={() => ({ city: '', sector: '', services: '' })}
      titleOf={(x, i) => [x.city, x.sector].filter(Boolean).join(' — ') || `Attività ${i + 1}`}
      fields={[
        { key: 'city', label: 'Città', hint: 'Come si scrive sulla mappa, es. Taranto, Ferrara, Roma' },
        { key: 'sector', label: 'Settore', hint: 'Es. ristorante, parrucchiere, studio medico' },
        { key: 'services', label: 'Servizi (separati da virgola)', hint: 'Es. gestione social, video' },
      ]} />
  </div>
);
