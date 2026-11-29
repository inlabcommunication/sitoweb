// «Importa caso da file» (Direttore 25/11, opzione B): un caso studio preparato in un file JSON
// entra nell'editor dei casi come BOZZA. Le immagini e i video si indicano con "media:nome-file"
// e si cercano per nome nella Libreria media (già caricati da Nicola). Nessuna scrittura qui:
// il caso va online solo con il normale «Salva» della dashboard (che fa anche il deploy).
import { useRef, useState } from 'react';
import { CheckCircle, XCircle, Upload } from 'lucide-react';
import { getLibraryItems } from './MediaLibrary';
import { prepareImport, type ImportResult, type Media } from './caseImportCore';

/** Pulsante + anteprima nell'editor dei casi studio. onAdd riceve il caso pronto (bozza). */
export const CaseImport = ({ existingIds, onAdd }: { existingIds: string[]; onAdd: (c: any) => void }) => {
  const input = useRef<HTMLInputElement>(null);
  const [res, setRes] = useState<(ImportResult & { file: string }) | null>(null);
  const [busy, setBusy] = useState(false);

  const pick = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    try {
      let raw: unknown;
      try { raw = JSON.parse(await f.text()); } catch { setRes({ file: f.name, errors: ['Il file non è un JSON valido.'], caseData: null, media: [] }); return; }
      const library = await getLibraryItems();
      setRes({ file: f.name, ...prepareImport(raw, existingIds, library as Media[]) });
    } finally {
      setBusy(false);
      if (input.current) input.current.value = '';
    }
  };
  const missing = res?.media.filter((m) => !m.url) || [];

  return (
    <div style={{ margin: '10px 0 16px' }}>
      <input ref={input} type="file" accept="application/json,.json" style={{ display: 'none' }} onChange={(e) => pick(e.target.files?.[0])} />
      <button onClick={() => input.current?.click()} disabled={busy} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: 'rgba(205,178,255,0.1)', border: '.5px solid #cdb2ff44', borderRadius: 8, color: '#cdb2ff', cursor: 'pointer', fontSize: 12 }}>
        <Upload size={13} /> {busy ? 'Lettura…' : 'Importa caso da file'}
      </button>
      {res && (
        <div role="region" aria-label="Anteprima importazione" style={{ marginTop: 10, padding: '12px 14px', border: '.5px solid var(--b)', borderRadius: 12, background: 'rgba(255,255,255,0.03)', fontSize: 12, lineHeight: 1.6 }}>
          <div style={{ marginBottom: 6, color: 'var(--m)' }}>File: <b>{res.file}</b></div>
          {res.errors.length > 0 ? (
            <div role="alert" style={{ color: '#ffb4b4' }}>
              <b>Il file non può essere importato</b> (nessuna modifica fatta):
              <ul style={{ margin: '4px 0 0 18px' }}>{res.errors.map((e) => <li key={e}>{e}</li>)}</ul>
            </div>
          ) : res.caseData && (
            <>
              <div>Caso: <b>{res.caseData.client}</b> — {res.caseData.title} · pagina /casi-studio/{res.caseData.id} · {res.caseData.blocks.length} blocchi · <b>bozza</b></div>
              <div style={{ marginTop: 8 }}>Foto e video dalla Libreria media:</div>
              <ul style={{ listStyle: 'none', margin: '4px 0 0', padding: 0 }}>
                {res.media.map((m, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '3px 0' }}>
                    {m.url ? <CheckCircle size={14} color="#a3e4a3" aria-label="trovato" /> : <XCircle size={14} color="#ffb4b4" aria-label="mancante" />}
                    {m.url && m.kind === 'image' && <img src={m.url.replace('/upload/', '/upload/w_80,h_80,c_fill,q_auto,f_auto/')} alt="" width={32} height={32} style={{ borderRadius: 4, objectFit: 'cover' }} />}
                    <span>{m.where}: <code>{m.name}</code>{!m.url && ' — non trovato: caricalo nella Libreria media con questo nome'}</span>
                  </li>
                ))}
              </ul>
              {missing.length > 0 ? (
                <div role="alert" style={{ marginTop: 8, color: '#ffb4b4' }}>Mancano {missing.length} file nella Libreria media: caricali (con lo stesso nome) e importa di nuovo il file.</div>
              ) : (
                <button onClick={() => { onAdd(res.caseData); setRes(null); }} className="btn btn-p" style={{ marginTop: 10 }}>
                  Aggiungi come bozza
                </button>
              )}
              <div style={{ marginTop: 8, color: 'var(--m)' }}>Dopo l'aggiunta: controlla il caso qui sotto e premi <b>Salva</b>. Resta in bozza finché non spunti «Pubblica».</div>
            </>
          )}
          <button onClick={() => setRes(null)} style={{ marginTop: 8, background: 'none', border: 'none', color: 'var(--m)', cursor: 'pointer', fontSize: 11, textDecoration: 'underline' }}>Chiudi</button>
        </div>
      )}
    </div>
  );
};
