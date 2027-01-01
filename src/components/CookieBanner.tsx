// Banner cookie: compare solo se Google Analytics è configurato e il visitatore
// non ha ancora scelto. "Accetta" e "Rifiuta" hanno lo stesso peso, come
// richiesto dalle linee guida del Garante; la X equivale a rifiutare.
import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { GA_ID, getConsent, setConsent, onReopenConsent } from '../lib/ga';
import { linkClick, navigate } from '../lib/router';

export const CookieBanner: React.FC = () => {
  const [open, setOpen] = useState(() => !!GA_ID && getConsent() === null);
  useEffect(() => onReopenConsent(() => setOpen(true)), []);
  if (!GA_ID || !open) return null;

  const choose = (c: 'granted' | 'denied') => { setConsent(c); setOpen(false); };
  // Rifiuta e Accetta: stessa larghezza, stessa altezza, stesso colore (stesso peso, Garante)
  const btn: React.CSSProperties = { flex: 1, minHeight: 44, padding: '0 14px', borderRadius: 100, fontSize: 12, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'inherit', background: 'transparent', color: 'var(--t)', border: '1px solid rgba(205,178,255,.55)' };

  return (
    <div role="dialog" aria-live="polite" aria-label="Preferenze cookie" className="nb-touch ck-banner"
      style={{ position: 'fixed', zIndex: 10000, background: 'rgba(24,23,23,0.97)', backdropFilter: 'blur(14px)', border: '.5px solid rgba(205,178,255,0.3)', borderRadius: 16, boxShadow: '0 20px 60px rgba(0,0,0,.5)' }}>
      {/* Basso (circa 130 px da telefono): copre meno pulsanti della pagina */}
      <style>{`.ck-banner{left:8px;bottom:8px;width:calc(100vw - 16px);padding:10px 12px}@media(min-width:700px){.ck-banner{left:16px;bottom:16px;width:560px;padding:12px 16px}}`}</style>
      <button onClick={() => choose('denied')} aria-label="Chiudi e rifiuta" style={{ position: 'absolute', top: 0, right: 0, width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', color: 'var(--m)', cursor: 'pointer', padding: 0 }}><X size={16} /></button>
      <p style={{ fontSize: 13, color: 'var(--m)', lineHeight: 1.4, marginBottom: 8, paddingRight: 30 }}>
        Usiamo cookie tecnici e, solo se accetti, cookie statistici di Google Analytics. Se rifiuti o chiudi con la X continui senza.{' '}
        <a href="/privacy" onClick={linkClick(() => navigate('/privacy'))} style={{ color: 'var(--a)', textDecoration: 'underline' }}>Privacy e cookie</a>
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => choose('denied')} style={btn}>Rifiuta</button>
        <button onClick={() => choose('granted')} style={btn}>Accetta</button>
      </div>
    </div>
  );
};
