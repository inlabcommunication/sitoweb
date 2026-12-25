import { useEffect, useState } from 'react';
import type React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Calendar, Download, Search, Trash2, MessageSquare, Tag, X } from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { firebaseConfig } from '../lib/firebaseConfig';
import { collection, query, orderBy, getDocs, doc, updateDoc, deleteDoc, limit, startAfter, type QueryDocumentSnapshot } from 'firebase/firestore';

type Lead = {
  id: string;
  email: string | null;
  name: string | null;
  phone: string | null;
  intent: string | null;
  source: string;
  status: Status;
  notes: string | null;
  /** da dove arriva la visita (P1-2, dal 12/11): prima pagina, provenienza, UTM */
  attribution?: { landing: string | null; page: string | null; referrer: string | null; utm_source: string | null; utm_medium: string | null; utm_campaign: string | null; click: string | null; servizio?: string | null } | null;
  fonte?: string | null;
  /** risposta a "Come ci hai conosciuto?" del modulo contatti (GS-3, dal 23/11) */
  come_ci_hai_conosciuto?: string | null;
  page?: string | null;
  /** valore del contratto in euro: solo interno, mai pubblicato */
  value_eur?: number | null;
  conversation: any[] | null;
  created_at: string;
};

/** Titolo del lead: email, altrimenti telefono o nome (la chat può raccogliere solo il telefono). */
const leadTitle = (l: Lead) => l.email || l.phone || l.name || 'Contatto senza recapito';

// Stato commerciale (richiesta SEO 12/11, P1-2). "contacted" e "closed" sono i vecchi stati:
// restano leggibili sui lead già salvati, ma non si scelgono più.
type Status = 'new' | 'qualified' | 'call' | 'quote' | 'won' | 'lost' | 'irrelevant' | 'contacted' | 'closed';
const STATUSES = ['new', 'qualified', 'call', 'quote', 'won', 'lost', 'irrelevant'] as const;
const STATUS_LABEL: Record<Status, string> = { new: 'Nuovo', qualified: 'Qualificato', call: 'Call fatta', quote: 'Preventivo inviato', won: 'Vinto', lost: 'Perso', irrelevant: 'Non pertinente', contacted: 'Contattato', closed: 'Chiuso' };
const STATUS_COLOR: Record<Status, string> = { new: '#cdb2ff', qualified: '#a3e4a3', call: '#9fd3ff', quote: '#ffd699', won: '#5fe08a', lost: '#ff9b9b', irrelevant: 'rgba(255,255,255,0.3)', contacted: '#ffd699', closed: 'rgba(255,255,255,0.3)' };
const statusOf = (l: Lead): Status => (l.status in STATUS_LABEL ? l.status : 'new');
const pageUrl = (p?: string | null) => (p ? p : '—');

// Lead caricati per volta (audit 24/11, P2): una pagina da 500, poi «Carica altri»
const PAGE = 500;

export const Leads = ({ onStatusChange }: { onStatusChange?: () => void } = {}) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Lead | null>(null);
  const [filter, setFilter] = useState<'all' | Status>('all');
  const [search, setSearch] = useState('');
  const [loadError, setLoadError] = useState('');
  const [check, setCheck] = useState<{ project?: string; total?: number; last?: { created_at: string; source: string } | null; error?: string; discarded?: { trappola_token_valido: number } } | null>(null);
  const [checking, setChecking] = useState(false);
  const [lastDoc, setLastDoc] = useState<QueryDocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [cap, setCap] = useState<{ count: number; limit: number } | null>(null);

  const load = async () => {
    if (!db) { setLoading(false); return; }
    setLoading(true);
    setLoadError('');
    try {
      const snap = await getDocs(query(collection(db, 'leads'), orderBy('created_at', 'desc'), limit(PAGE)));
      setLeads(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Lead)));
      setLastDoc(snap.docs[snap.docs.length - 1] ?? null);
      setHasMore(snap.size === PAGE);
    } catch (e: any) {
      console.error('Caricamento lead non riuscito', e);
      setLoadError(e?.code === 'permission-denied'
        ? 'Permesso negato: questo account non è tra gli admin del database oppure le regole Firestore non sono aggiornate.'
        : `Caricamento non riuscito (${e?.code || e?.message || 'errore sconosciuto'}).`);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = async () => {
    if (!db || !lastDoc) return;
    setLoadingMore(true);
    try {
      const snap = await getDocs(query(collection(db, 'leads'), orderBy('created_at', 'desc'), startAfter(lastDoc), limit(PAGE)));
      setLeads((prev) => [...prev, ...snap.docs.map((d) => ({ id: d.id, ...d.data() } as Lead))]);
      setLastDoc(snap.docs[snap.docs.length - 1] ?? lastDoc);
      setHasMore(snap.size === PAGE);
    } catch (e: any) {
      setLoadError(`Caricamento non riuscito (${e?.code || e?.message || 'errore sconosciuto'}).`);
    } finally {
      setLoadingMore(false);
    }
  };

  // Confronta il progetto in cui il server salva i lead con quello letto dalla dashboard.
  // Parte da sola all'apertura (senza rileggere i lead) e si vede solo se c'è un problema;
  // col pulsante si vede sempre e i lead si ricaricano.
  const [checkShown, setCheckShown] = useState(false);
  const verify = async () => {
    setChecking(true);
    try {
      const token = await auth?.currentUser?.getIdToken();
      const r = await fetch('/api/lead', { headers: { Authorization: `Bearer ${token || ''}` } });
      const d = await r.json().catch(() => ({}));
      setCheck(r.ok ? d : { error: d.error || `HTTP ${r.status}` });
    } catch (e: any) {
      setCheck({ error: e?.message || 'Verifica non riuscita' });
    } finally {
      setChecking(false);
    }
  };
  const runCheck = async () => { setCheckShown(true); await verify(); load(); onStatusChange?.(); };
  const dashboardProject = firebaseConfig.projectId || '';

  useEffect(() => { load(); verify(); }, []);
  // Tetto giornaliero dei lead (Direttore 25/11): se è raggiunto, un avviso in cima alla pagina
  useEffect(() => {
    (async () => {
      try {
        const token = await auth?.currentUser?.getIdToken();
        if (!token) return;
        const r = await fetch('/api/lead?cap=1', { headers: { Authorization: `Bearer ${token}` } });
        const d = await r.json().catch(() => null);
        if (r.ok && d && typeof d.count === 'number' && typeof d.limit === 'number') setCap({ count: d.count, limit: d.limit });
      } catch { /* l'avviso è facoltativo */ }
    })();
  }, []);

  const updateLead = async (id: string, patch: Partial<Lead>) => {
    if (!db) return;
    await updateDoc(doc(db, 'leads', id), { ...patch, updated_at: new Date().toISOString() });
    setLeads(leads.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    if (selected?.id === id) setSelected({ ...selected, ...patch });
    if ('status' in patch) onStatusChange?.();
  };

  const deleteLead = async (id: string) => {
    if (!db) return;
    if (!confirm('Eliminare definitivamente questo lead?')) return;
    await deleteDoc(doc(db, 'leads', id));
    setLeads(leads.filter((l) => l.id !== id));
    if (selected?.id === id) setSelected(null);
    onStatusChange?.();
  };

  const exportCsv = () => {
    const rows = [['Email', 'Nome', 'Telefono', 'Intento', 'Stato', 'Data', 'Fonte', 'Come ci ha conosciuto', 'Prima pagina', 'Pagina del contatto', 'Valore €', 'Note']];
    leads.forEach((l) => rows.push([l.email ?? '', l.name ?? '', l.phone ?? '', l.intent ?? '', STATUS_LABEL[statusOf(l)], new Date(l.created_at).toLocaleString('it'), l.fonte ?? '', l.come_ci_hai_conosciuto ?? '', l.attribution?.landing ?? '', l.page ?? l.attribution?.page ?? '', l.value_eur != null ? String(l.value_eur) : '', (l.notes ?? '').replace(/\n/g, ' ')]));
    // Celle che iniziano con = + - @ tab o a capo: apostrofo davanti, così Excel/Sheets non le
    // eseguono come formule (i nomi arrivano dal modulo pubblico; proposta analista 12/11)
    const safe = (c: string) => (/^[=+\-@\t\r]/.test(c) ? `'${c}` : c);
    const csv = rows.map((r) => r.map((c) => `"${safe(String(c)).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `inlab-leads-${new Date().toISOString().split('T')[0]}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = leads.filter((l) => {
    if (filter !== 'all' && statusOf(l) !== filter) return false;
    if (search) { const q = search.toLowerCase(); if (!(l.email ?? '').toLowerCase().includes(q) && !(l.phone ?? '').includes(q) && !(l.intent ?? '').toLowerCase().includes(q) && !(l.name ?? '').toLowerCase().includes(q)) return false; }
    return true;
  });

  const counts = Object.fromEntries((Object.keys(STATUS_LABEL) as Status[]).map((s) => [s, leads.filter((l) => statusOf(l) === s).length])) as Record<Status, number>;
  // vecchi stati nei filtri solo se qualche lead li ha ancora
  const filterStatuses: Status[] = [...STATUSES, ...(['contacted', 'closed'] as const).filter((s) => counts[s] > 0)];

  return (
    <div style={{ padding: '2rem', maxWidth: 1280, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div><div className="section-label" style={{ marginBottom: 8 }}>Lead raccolti</div><h2 style={{ fontFamily: 'var(--fd)', fontSize: '2.5rem', letterSpacing: '.02em' }}>CONTATTI</h2></div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button onClick={runCheck} disabled={checking} className="btn btn-g">{checking ? 'Verifico…' : 'Aggiorna e verifica'}</button>
          <button onClick={exportCsv} disabled={leads.length === 0} className="btn btn-g" style={{ opacity: leads.length === 0 ? 0.4 : 1 }}><Download size={14} /> Esporta CSV</button>
        </div>
      </div>

      {cap && cap.count >= cap.limit && <div role="alert" style={{ padding: '12px 16px', marginBottom: '1rem', borderRadius: 12, border: '.5px solid #ff9b9b', color: '#ffb4b4', fontSize: 13, lineHeight: 1.6 }}>
        <b>Tetto raggiunto oggi:</b> oggi sono già stati salvati {cap.limit} lead, il massimo giornaliero. Fino a mezzanotte (UTC) i nuovi invii non vengono salvati e chi scrive vede email e telefono di InLab. Se non aspettavi così tanti contatti è probabilmente spam: avvisa Sito Inlab.
      </div>}
      {loadError && <div role="alert" style={{ padding: '12px 16px', marginBottom: '1rem', borderRadius: 12, border: '.5px solid #ff9b9b', color: '#ffb4b4', fontSize: 13 }}>{loadError}</div>}
      {!loading && counts.new > 0 && (() => {
        const oldest = Math.min(...leads.filter((l) => statusOf(l) === 'new').map((l) => new Date(l.created_at).getTime()).filter((t) => !isNaN(t)));
        const days = isFinite(oldest) ? Math.floor((Date.now() - oldest) / 86400000) : 0;
        const wait = days === 0 ? 'da oggi' : days === 1 ? 'da 1 giorno' : `da ${days} giorni`;
        return <div style={{ padding: '12px 16px', marginBottom: '1rem', borderRadius: 12, border: '.5px solid rgba(205,178,255,.45)', color: 'var(--t)', fontSize: 14, lineHeight: 1.6 }}>
          <b>{counts.new === 1 ? '1 richiesta nuova' : `${counts.new} richieste nuove`}</b>, {counts.new === 1 ? 'aspetta' : 'la più vecchia aspetta'} {wait}.
        </div>;
      })()}
      {check && !loading && (() => {
        const mismatch = !!(check.project && dashboardProject && check.project !== dashboardProject);
        // con altre pagine ancora da caricare il server ne vede di più per forza: non è un problema
        const missing = !check.error && !hasMore && (check.total ?? 0) > leads.length;
        const ok = !check.error && !mismatch && !missing;
        const discarded = !!check.discarded && check.discarded.trappola_token_valido > 0;
        if (ok && !discarded && !checkShown) return null;
        return (
          <div role="status" style={{ padding: '12px 16px', marginBottom: '1rem', borderRadius: 12, border: `.5px solid ${ok ? '#a3e4a3' : '#ffd699'}`, color: 'var(--t)', fontSize: 13, lineHeight: 1.6 }}>
            {check.error ? <>Il server non riesce a leggere il database: <b>{check.error}</b>. Controlla la variabile FIREBASE_SERVICE_ACCOUNT_KEY su Vercel.</> : <>
              Il server salva nel progetto <b>{check.project || 'sconosciuto'}</b>, la dashboard legge dal progetto <b>{dashboardProject || 'sconosciuto'}</b>.
              {' '}Lead visti dal server: <b>{check.total}</b>; dalla dashboard: <b>{leads.length}</b>.
              {check.last && <> Ultimo salvato: {new Date(check.last.created_at).toLocaleString('it')} ({check.last.source === 'chatbot' ? 'chatbot' : 'modulo'}).</>}
              {mismatch && <><br /><b>I due progetti sono diversi:</b> la chiave FIREBASE_SERVICE_ACCOUNT_KEY su Vercel appartiene a un altro progetto Firebase. Va sostituita con una chiave del progetto {dashboardProject}.</>}
              {!mismatch && missing && <><br /><b>Il server vede più lead della dashboard:</b> controlla che il tuo account sia tra gli admin e che le regole Firestore siano pubblicate.</>}
              {ok && <> Collegamento corretto.</>}
              {check.discarded && check.discarded.trappola_token_valido > 0 && <><br /><b>Attenzione:</b> negli ultimi 7 giorni almeno <b>{check.discarded.trappola_token_valido}</b> invii sono stati scartati con il campo nascosto pieno ma tempi da persona: potrebbe essere la compilazione automatica di un browser (lead veri persi). Avvisa Sito Inlab.</>}
            </>}
          </div>
        );
      })()}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1rem' }}>
        {(['all', ...filterStatuses] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding: '6px 14px', borderRadius: 100, fontSize: 11, fontWeight: 500, letterSpacing: '.12em', textTransform: 'uppercase', border: '.5px solid var(--b)', background: filter === s ? 'var(--a)' : 'transparent', color: filter === s ? '#000' : 'var(--m)', cursor: 'pointer', transition: 'all .2s' }}>
            {s === 'all' ? 'Tutti' : STATUS_LABEL[s]} · {s === 'all' ? leads.length : counts[s]}
          </button>
        ))}
      </div>

      <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
        <Search size={14} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--m)' }} />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cerca per email, nome o intento..." style={{ width: '100%', padding: '10px 14px 10px 38px', background: 'rgba(255,255,255,0.04)', border: '.5px solid var(--b)', borderRadius: 100, color: 'var(--t)', fontSize: 13, fontFamily: 'var(--fb)', outline: 'none' }} />
      </div>

      {loading ? (
        <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--m)' }}>Caricamento...</div>
      ) : filtered.length === 0 ? (
        <div style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--m)', background: 'var(--s)', border: '.5px solid var(--b)', borderRadius: 20 }}>
          <Mail size={28} style={{ marginBottom: 12, opacity: 0.4 }} />
          <div style={{ fontSize: 14 }}>{leads.length === 0 ? 'Ancora nessun lead. I contatti dal chatbot appariranno qui.' : 'Nessun lead corrisponde ai filtri.'}</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((l, i) => (
            <motion.div key={l.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 25) * 0.02 }} onClick={() => setSelected(l)}
              style={{ padding: '1rem 1.25rem', background: 'var(--s)', border: '.5px solid var(--b)', borderRadius: 14, cursor: 'pointer', display: 'grid', gridTemplateColumns: 'auto 1fr auto auto', gap: 16, alignItems: 'center', transition: 'border-color .2s' }}
              whileHover={{ borderColor: 'rgba(205,178,255,0.3)', x: 2 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: STATUS_COLOR[statusOf(l)] }} />
              <div><div style={{ fontSize: 14, color: 'var(--t)', marginBottom: 2 }}>{leadTitle(l)}</div><div style={{ fontSize: 12, color: 'var(--m)' }}>{l.intent ?? 'Contatto generico'}{l.fonte ? ` · ${l.fonte}` : ''}</div></div>
              <div style={{ fontSize: 11, color: 'var(--m)', textAlign: 'right' }}>{new Date(l.created_at).toLocaleDateString('it', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</div>
              <div style={{ fontSize: 10, letterSpacing: '.1em', textTransform: 'uppercase', color: STATUS_COLOR[statusOf(l)], fontWeight: 500 }}>{STATUS_LABEL[statusOf(l)]}</div>
            </motion.div>
          ))}
        </div>
      )}
      {!loading && hasMore && (
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button onClick={loadMore} disabled={loadingMore} className="btn btn-g">{loadingMore ? 'Caricamento...' : `Carica altri (mostrati ${leads.length})`}</button>
          <div style={{ fontSize: 11, color: 'var(--m)', marginTop: 6 }}>Ricerca, filtri ed esportazione CSV valgono per i lead caricati.</div>
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 100 }} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 'min(500px, 100vw)', background: 'var(--bg)', borderLeft: '.5px solid var(--b)', zIndex: 101, overflowY: 'auto', padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div><div className="section-label" style={{ marginBottom: 6 }}>Lead</div><h3 style={{ fontFamily: 'var(--fs)', fontSize: '1.6rem' }}>{leadTitle(selected)}</h3></div>
                <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: 'var(--m)', cursor: 'pointer', padding: 4 }}><X size={20} /></button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <Field icon={<Calendar size={14} />} label="Data">{new Date(selected.created_at).toLocaleString('it')}</Field>
                {selected.name && <Field icon={<Tag size={14} />} label="Nome">{selected.name}</Field>}
                {selected.phone && <Field icon={<Phone size={14} />} label="Telefono">{selected.phone}</Field>}
                {selected.intent && <Field icon={<Tag size={14} />} label="Intento">{selected.intent}</Field>}
                {selected.come_ci_hai_conosciuto && <Field icon={<Tag size={14} />} label="Come ci ha conosciuto">{selected.come_ci_hai_conosciuto}</Field>}
                {/* Da dove arriva (P1-2): presente sui lead dal 12/11 */}
                {selected.attribution ? <>
                  <Field icon={<Tag size={14} />} label="Fonte">{selected.fonte || '—'}{selected.attribution.utm_campaign ? ` · campagna ${selected.attribution.utm_campaign}` : ''}</Field>
                  <Field icon={<Tag size={14} />} label="Prima pagina vista">{pageUrl(selected.attribution.landing)}</Field>
                  <Field icon={<Tag size={14} />} label="Pagina del contatto">{pageUrl(selected.page || selected.attribution.page)}</Field>
                  {selected.attribution.referrer && <Field icon={<Tag size={14} />} label="Sito di provenienza">{selected.attribution.referrer}</Field>}
                  {selected.attribution.servizio && <Field icon={<Tag size={14} />} label="Arrivato dal link del servizio">{selected.attribution.servizio}</Field>}
                </> : selected.page ? <Field icon={<Tag size={14} />} label="Pagina del contatto">{selected.page}</Field> : null}
                <div>
                  <div style={{ fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--m)', marginBottom: 8 }}>Stato</div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {STATUSES.map((s) => (
                      <button key={s} onClick={() => updateLead(selected.id, { status: s })} style={{ padding: '6px 12px', borderRadius: 100, fontSize: 11, fontWeight: 500, letterSpacing: '.1em', textTransform: 'uppercase', border: `.5px solid ${statusOf(selected) === s ? STATUS_COLOR[s] : 'var(--b)'}`, background: statusOf(selected) === s ? `${STATUS_COLOR[s]}22` : 'transparent', color: statusOf(selected) === s ? STATUS_COLOR[s] : 'var(--m)', cursor: 'pointer' }}>
                        {STATUS_LABEL[s]}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="lead-value" style={{ display: 'block', fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--m)', marginBottom: 8 }}>Valore contratto € (facoltativo, solo interno)</label>
                  <input id="lead-value" type="number" min={0} step={1} inputMode="numeric" value={selected.value_eur ?? ''}
                    onChange={(e) => setSelected({ ...selected, value_eur: e.target.value === '' ? null : Math.max(0, Number(e.target.value)) })}
                    onBlur={() => updateLead(selected.id, { value_eur: Number.isFinite(selected.value_eur as number) ? selected.value_eur : null })}
                    style={{ width: 180, padding: '10px 12px', background: 'rgba(255,255,255,0.04)', border: '.5px solid var(--b)', borderRadius: 12, color: 'var(--t)', fontSize: 13, fontFamily: 'var(--fb)', outline: 'none' }} />
                </div>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--m)', marginBottom: 8 }}>Note interne</div>
                  <textarea value={selected.notes ?? ''} onChange={(e) => setSelected({ ...selected, notes: e.target.value })} onBlur={() => updateLead(selected.id, { notes: selected.notes })} placeholder="Aggiungi note sulla trattativa..."
                    style={{ width: '100%', minHeight: 80, padding: 12, background: 'rgba(255,255,255,0.04)', border: '.5px solid var(--b)', borderRadius: 12, color: 'var(--t)', fontSize: 13, fontFamily: 'var(--fb)', outline: 'none', resize: 'vertical' }} />
                </div>
                {selected.conversation && selected.conversation.length > 0 && (
                  <div>
                    <div style={{ fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--m)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}><MessageSquare size={12} />Conversazione chatbot</div>
                    <div style={{ background: 'var(--s)', border: '.5px solid var(--b)', borderRadius: 16, padding: '1rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {selected.conversation.map((m: any, i: number) => (
                        <div key={i} style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%', padding: '8px 12px', borderRadius: m.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', background: m.role === 'user' ? 'rgba(205,178,255,0.15)' : 'rgba(255,255,255,0.04)', fontSize: 12, lineHeight: 1.5, color: 'var(--t)' }}>
                          {m.content}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <button onClick={() => deleteLead(selected.id)} style={{ marginTop: '1rem', padding: '10px 16px', background: 'rgba(255,100,100,0.08)', border: '.5px solid rgba(255,100,100,0.2)', borderRadius: 100, color: '#ff8888', fontSize: 11, fontWeight: 500, letterSpacing: '.1em', textTransform: 'uppercase', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6, alignSelf: 'flex-start' }}>
                  <Trash2 size={12} /> Elimina lead
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const Field = ({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) => (
  <div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--m)', marginBottom: 4 }}>{icon}{label}</div>
    <div style={{ fontSize: 14, color: 'var(--t)' }}>{children}</div>
  </div>
);
