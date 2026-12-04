module.exports = {
  slug: 'social-studi-dentistici-medici-taranto',
  hero: {
    tag: 'SOCIAL · STUDI MEDICI',
    title: 'Social per<br>studi <span class="acc">dentistici</span><br>e medici',
    size: 60,
    sub: 'Cosa si può comunicare in provincia di Taranto',
    visual: `<svg viewBox="0 0 430 470" width="430" height="470" font-family="'Liberation Sans'">
  <rect x="45" y="50" width="340" height="370" rx="22" fill="#262525" stroke="rgba(255,255,255,.12)" stroke-width="2"/>
  <text x="75" y="100" font-size="16" font-weight="700" letter-spacing="2" fill="#cdb2ff">SÌ, INFORMARE</text>
  ${['Il team','I servizi','La prima visita'].map((l,i)=>`<text x="75" y="${140+i*36}" font-size="18" fill="rgba(240,237,230,.9)">✓ ${l}</text>`).join('')}
  <text x="75" y="290" font-size="16" font-weight="700" letter-spacing="2" fill="rgba(240,237,230,.6)">NO, PROMETTERE</text>
  ${['Risultati garantiti','Prima e dopo'].map((l,i)=>`<text x="75" y="${330+i*36}" font-size="18" fill="rgba(240,237,230,.55)">✕ ${l}</text>`).join('')}
</svg>`
  },
  inline: [
    { type: 'steps', name: 'contenuti-studio-medico', tag: 'COSA PUBBLICARE', title: 'Contenuti che <span class="acc">informano</span>', cols: 2, items: [
      ['Il team', 'Titoli, specializzazioni e ruoli'],
      ['I servizi', 'Prestazioni spiegate con chiarezza'],
      ['La prima visita', 'Come si svolge e come si prenota'],
      ['Le domande dei pazienti', 'Risposte brevi, senza promesse']
    ] }
  ]
};
