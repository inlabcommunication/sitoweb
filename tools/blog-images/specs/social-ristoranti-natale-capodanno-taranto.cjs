module.exports = {
  slug: 'social-ristoranti-natale-capodanno-taranto',
  hero: {
    tag: 'RISTORANTI · FESTE',
    title: 'Social per<br>ristoranti a<br><span class="acc">Natale</span> e Capodanno',
    size: 58,
    sub: 'Menu delle feste, prenotazioni e cenoni in provincia di Taranto',
    visual: `<svg viewBox="0 0 430 470" width="430" height="470" font-family="'Liberation Sans'">
  <rect x="45" y="50" width="340" height="370" rx="22" fill="#262525" stroke="rgba(255,255,255,.12)" stroke-width="2"/>
  <text x="75" y="100" font-size="16" font-weight="700" letter-spacing="2" fill="#cdb2ff">DICEMBRE</text>
  ${[['1-7','Menu di Natale'],['15','Cenone di Capodanno'],['20-30','Posti rimasti'],['2 gen','Grazie e recensioni']].map(([d,l],i)=>`<rect x="75" y="${125+i*70}" width="280" height="52" rx="14" fill="${i===1?'#2b2440':'rgba(255,255,255,.05)'}" stroke="${i===1?'rgba(205,178,255,.6)':'none'}"/><text x="95" y="${158+i*70}" font-size="17" font-weight="800" fill="#cdb2ff">${d}</text><text x="170" y="${158+i*70}" font-size="17" fill="rgba(240,237,230,.9)">${l}</text>`).join('')}
</svg>`
  },
  inline: [
    { type: 'timeline', name: 'calendario-feste-ristorante', tag: 'IL CALENDARIO', title: 'Le feste di un <span class="acc">ristorante</span>', items: [
      ['Inizio dic', 'Menu di Natale', 'Pranzi, cene e feste aziendali'],
      ['Metà dic', 'Capodanno', 'Menu, orari e data ultima', 1],
      ['Fine dic', 'Posti rimasti', 'Storie dalla cucina e promemoria'],
      ['Gennaio', 'Dopo le feste', 'Grazie, foto e recensioni']
    ] }
  ]
};
