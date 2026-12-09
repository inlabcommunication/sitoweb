module.exports = {
  slug: 'muse-meta-agente-ai-attivita-locale',
  hero: {
    tag: 'NOVITÀ · AGENTI AI',
    title: 'Muse di Meta<br>arriva in <span class="acc">Italia</span>',
    size: 64,
    sub: 'Cosa cambia per un\'attività in provincia di Taranto',
    visual: `<svg viewBox="0 0 460 470" width="460" height="470" font-family="'Liberation Sans'">
  <rect x="10" y="40" width="440" height="390" rx="26" fill="#262525" stroke="rgba(255,255,255,.1)" stroke-width="2"/>
  <rect x="40" y="70" width="300" height="56" rx="16" fill="rgba(255,255,255,.07)"/>
  <text x="60" y="104" font-size="18" fill="#f0ede6">Prenota una visita per martedì</text>
  <rect x="120" y="150" width="300" height="150" rx="16" fill="#2b2440" stroke="rgba(205,178,255,.55)" stroke-width="2"/>
  <text x="142" y="184" font-size="15" fill="rgba(240,237,230,.8)">Apro il sito dell'attività…</text>
  <rect x="142" y="202" width="256" height="26" rx="8" fill="rgba(255,255,255,.08)"/>
  <rect x="142" y="238" width="256" height="26" rx="8" fill="rgba(255,255,255,.08)"/>
  <text x="152" y="220" font-size="13" fill="rgba(240,237,230,.6)">Nome</text>
  <text x="152" y="256" font-size="13" fill="rgba(240,237,230,.6)">Giorno e ora</text>
  <text x="142" y="288" font-size="15" font-weight="700" fill="#cdb2ff">Posso inviare la richiesta?</text>
  <rect x="40" y="330" width="180" height="56" rx="16" fill="#cdb2ff"/>
  <text x="130" y="364" text-anchor="middle" font-size="18" font-weight="700" fill="#1e1d1d">Sì, invia</text>
</svg>`
  },
  inline: [
    { type: 'compare', name: 'muse-cosa-sappiamo', tag: 'MUSE IN ITALIA', title: 'Cosa sappiamo e <span class="acc">cosa no</span>',
      left: { label: 'Non ancora detto', items: ['Se parla italiano', 'Da quali fonti cerca le attività', 'Se contatta negozi su WhatsApp', 'Quali partner ci sono in Italia'] },
      right: { label: 'Confermato da Meta', items: ['Disponibile nell\'UE dal 7 dicembre 2026', 'Dai 18 anni: app, muse.ai e WhatsApp', 'Apre siti, compila moduli, prenota', 'Chiede il permesso prima di email e acquisti'] } }
  ]
};
