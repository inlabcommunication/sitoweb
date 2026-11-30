# Nuova sede: Via Roma 70, Castellaneta (30/11/2026)

**Decisione di Nicola (30/11):** l'ufficio è in **Via Roma 70, 74011 Castellaneta (TA)**. Va tolta "Via Regina Margherita 26" da ogni parte del sito.

**Perché è urgente per la SEO locale:** l'indirizzo deve essere identico su sito, dati per Google (JSON-LD), llms.txt e Scheda Google. Se gli indirizzi non coincidono, Google si fida meno della Scheda e la mappa ne risente.

## Richieste per lo sviluppo: Sito Inlab
Sono le righe di `origin/main` trovate il 30/11. Vanno controllate anche sul branch del lotto 9.

| # | File e riga | Oggi | Nuovo |
|---|---|---|---|
| 1 | `src/seo/routes.ts` r.31 (`BUSINESS.street`, unica fonte di footer, Dove siamo, JSON-LD e llms.txt) | `'Via Regina Margherita, 26'` | `'Via Roma, 70'`; aggiornare anche il commento alla riga 30 ("Indirizzo confermato da Nicola il 30/11") |
| 2 | `src/data/cities.ts` r.111 (H2 "La nostra sede a Castellaneta") | "Siamo in Via Regina Margherita 26, nel centro di Castellaneta. Qui incontriamo…" | "Siamo in Via Roma 70, a Castellaneta. Qui incontriamo…" (il resto uguale) |
| 3 | `src/data/cities.ts` r.112 (link a Google Maps) | `query=InLab+Communication+Via+Regina+Margherita+26+Castellaneta` | `query=InLab+Communication+Via+Roma+70+Castellaneta` |
| 4 | `src/data/cities.ts` r.115 (faq3) | "…la nostra sede è in Via Regina Margherita 26…" | "…la nostra sede è in Via Roma 70…" |
| 5 | `src/data/cities.ts` r.117 (title) | già sostituito con T2 sul branch del lotto 9 | "Agenzia di comunicazione a Castellaneta (TA) \| InLab Communication" |
| 6 | `src/data/cities.ts` r.118 (description) | "Agenzia di comunicazione a Castellaneta, in Via Regina Margherita 26: video, social e sponsorizzate…" | "Agenzia di comunicazione a Castellaneta, in Via Roma 70: video, social e sponsorizzate per il paese e la Marina. Preventivo gratuito." |
| 7 | `src/data/cities.ts` r.119 (intro) | "Siamo a Castellaneta, in Via Regina Margherita 26: per le attività…" | "Siamo a Castellaneta, in Via Roma 70: per le attività…" |
| 8 | `src/data/cities.ts` r.126 (altreFaq) | "Sì: siamo in Via Regina Margherita 26 a Castellaneta…" | "Sì: siamo in Via Roma 70 a Castellaneta…" |
| 9 | `src/admin/ContentEditor.tsx` r.295 (suggerimento in dashboard) | "(Via Regina Margherita, 26 — Castellaneta)" | "(Via Roma, 70 — Castellaneta)" |

**Note:**
- "nel centro di" è stato tolto perché non è verificato per la nuova via.
- Dopo la modifica: build, nessuna "Regina Margherita" in `dist/` (comprese `llms.txt` e `llms-full.txt`), JSON-LD con `streetAddress` "Via Roma, 70".
- Con la `lastmod` vera (T3) le pagine cambiate prenderanno la data del deploy.
- Un commit solo, perché è un'unica correzione di dato.

## Cosa fa Nicola fuori dal codice
1. **Dashboard → Contenuti → Contatti:** indirizzo della pagina Contatti, che è salvato nel database e non nel codice.
2. **Scheda Google (Google Business Profile):** nuovo indirizzo e posizione sulla mappa. Google può chiedere una nuova verifica. Il link `mapsUrl` del sito resta valido.
3. **Facebook, Instagram, LinkedIn:** indirizzo nelle informazioni della pagina.
4. **Elenchi online** dove c'è la vecchia via (Pagine Gialle, Bing Places, Apple Maps, ecc.), se presenti.
5. **Dopo il deploy:** Search Console → Controllo URL → Richiedi indicizzazione per la home, `/contatti` e `/agenzia-comunicazione-castellaneta`.

## Misura
| Cosa | Prima (30/11) | Obiettivo | Ricontrollo |
|---|---|---|---|
| Occorrenze di "Regina Margherita" nel sito online | 2 nella home, 3 in llms.txt, 6 nella pagina Castellaneta | 0 | subito dopo il deploy |
| Mappa per "agenzia di comunicazione castellaneta" (SerpApi) | InLab 2ª | resta tra le prime 3 dopo il cambio di indirizzo | 14/12 e 28/12 |
