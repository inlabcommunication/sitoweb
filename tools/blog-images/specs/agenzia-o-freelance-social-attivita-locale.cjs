module.exports = {
  slug: 'agenzia-o-freelance-social-attivita-locale',
  hero: {
    tag: 'GESTIONE SOCIAL · SCELTA',
    title: 'Agenzia<br>o <span class="acc">freelance</span><br>per i social?',
    size: 62,
    sub: 'Cosa conviene a un\'attività in provincia di Taranto',
    visual: `<svg viewBox="0 0 430 470" width="430" height="470" font-family="'Liberation Sans'">
  ${[['Agenzia','Più competenze insieme',0],['Freelance','Una competenza precisa',1],['Interno','Presenza ogni giorno',2]].map(([t,s,i])=>`<rect x="45" y="${60+i*125}" width="340" height="100" rx="20" fill="${i===0?'#2b2440':'#262525'}" stroke="${i===0?'rgba(205,178,255,.6)':'rgba(255,255,255,.12)'}" stroke-width="2"/><text x="75" y="${103+i*125}" font-size="26" font-weight="800" fill="${i===0?'#cdb2ff':'rgba(240,237,230,.92)'}">${t}</text><text x="75" y="${133+i*125}" font-size="16" fill="rgba(240,237,230,.7)">${s}</text>`).join('')}
</svg>`
  },
  inline: [
    { type: 'steps', name: 'agenzia-freelance-interno', tag: 'COME SCEGLIERE', title: 'Le cinque <span class="acc">domande</span>', cols: 2, items: [
      ['Il tuo tempo', 'Puoi mandare foto e idee?'],
      ['Le riprese', 'Chi viene a girare sul posto?'],
      ['Le sponsorizzate', 'Chi imposta e segue le campagne?'],
      ['Le ferie', 'Chi pubblica quando manca qualcuno?'],
      ['La strategia', 'Chi decide obiettivi e misura i risultati?']
    ] }
  ]
};
