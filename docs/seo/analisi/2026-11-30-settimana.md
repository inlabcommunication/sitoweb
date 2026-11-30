# Analisi della settimana (30/11/2026)

**Fonti:**
- Search Console: Controllo URL su tutte le 239 pagine della sitemap, il 29-30/11; rendimento fino al 27/11, ultimo giorno disponibile;
- GA4: novembre;
- SerpApi, Google Italia, 29-30/11;
- dati del Competitor, settimana del 30/11, su DuckDuckGo.

## 1. Indicizzazione
![Pagine indicizzate](grafici/2026-11-30-indicizzate.png)

**Totale: 217/239 (91%).** Il 23/11 erano 199/217. Nessuna pagina già indicizzata è uscita da Google.

| Tipo di pagina | Indicizzate |
|---|---|
| Agenzia | 72/78 |
| Gestione social | 71/78 |
| Blog | 29/31 |
| Clienti | 18/22 |

**Lotto 8:** 16/20 in una settimana. Mancano 4 pagine, "rilevate", cioè non ancora scaricate da Google:
- agenzia San Marzano;
- agenzia Oria;
- agenzia Bisceglie;
- gestione social Castrignano del Capo.

**Fuori da tempo:**
- agenzia Otranto, Cassano e Santeramo: scansionate e scartate;
- gestione social Locorotondo, Alberobello, Santeramo, Polignano, Bernalda e Potenza;
- Masseria Sacramento, Inox, Il Paradiso ed Emmesse;
- 2 articoli del 28/09: `meta-one-aziende` e `whatsapp-business-ai`.

### Scoperta importante: Google non ha ancora visto le modifiche di novembre
**101 pagine su 239** sono state scaricate da Google l'ultima volta a settembre o ottobre. Tra queste:
- `/agenzia-comunicazione-castellaneta`, ultima scansione il **03/10**;
- `/agenzia-comunicazione-massafra`, il **06/10**;
- `/agenzia-comunicazione-castellaneta-marina`, `/gestione-social-castellaneta` e `/gestione-social-taranto`, il 22/10;
- quasi tutte le pagine agenzia dei lotti 1-4.

**Cosa vuol dire:**
- per Google queste pagine sono ancora com'erano a ottobre;
- l'ottimizzazione di Castellaneta e Massafra del 03/11 e il template R9 del 16/11 non sono ancora stati visti;
- **il calo del 16-20/11 non si può attribuire a R9**;
- in quella settimana era in corso anche il core update di novembre, partito il 10-12/11 (Search Engine Journal, Search Engine Roundtable). Secondo il giro fonti del Blog (30/11) l'aggiornamento è finito il 24/11 ed è preannunciato quello di dicembre. Il confronto prima/dopo va fatto dal 25/11 in poi.

**Causa probabile:**
- la sitemap ha la data di modifica (`lastmod`) solo per gli articoli del blog, non per le pagine città e servizio;
- Google quindi non ha segnali che quelle pagine siano cambiate.
- Vedi la richiesta T3 nel brief del lotto 9.

## 2. Impressioni e clic
![Impressioni senza blog](grafici/2026-11-30-impressioni-senza-blog.png)

**Senza il blog le impressioni sono stabili:** circa 210-265 a settimana da ottobre.

| Pagine | Impressioni al giorno, 16-22/11 | Impressioni al giorno, 23-27/11 | Clic, 23-27/11 |
|---|---|---|---|
| Agenzia | 12,7 | 13,6 | 3 |

- **Home:** 10 impressioni nella settimana del 16/11 e 9 in 5 giorni dal 23/11. Il calo è lento da ottobre (28 nella settimana del 19/10). Con così pochi dati non si capisce la causa.
- **Settimana del 23/11 (5 giorni):** 8 clic, contro 2 della settimana prima.
- **Esito di R9:** non si può ancora misurare. Le pagine agenzia non scendono, e la maggior parte non è stata ancora riletta da Google.

## 3. Ricerche chiave su Google (SerpApi, località Taranto)

| Ricerca | Risultato InLab | Chi c'è sopra |
|---|---|---|
| "agenzia di comunicazione castellaneta" | **mappa: 2ª**; risultati: **5ª** con `/agenzia-comunicazione-castellaneta-marina` e **7ª** con `/agenzia-comunicazione-taranto` | Vyon, 1ª nella mappa e prima sotto con sito, Facebook e pagina contatti |
| "agenzia di comunicazione taranto" | non nei primi 9 (Search Console: posizione 21) | imprenditoridisuccesso, mediabrand, braincomputing, up3up, epops, n-quadro |
| "gestione social taranto" | non nei primi 9 | addlance, braincomputing, mediabrand, extra-web, digitall, Vyon, kaleidoscopiolab, prontopro |
| "social media manager taranto" | non nei primi 9 | braincomputing, prontopro, mediabrand, corsi e offerte di lavoro |
| "agenzia comunicazione massafra" | non nei primi 9 | Texture, Dotcom e Fabio Bax nella mappa; Instagram e directory nei risultati |

**Cosa hanno più di noi:**
- su Taranto: pagine dedicate a "gestione social media Taranto" con testi lunghi, di agenzie con sede in città, e molte recensioni sulla Scheda Google (n-quadro 63);
- su Massafra: agenzie del paese con la Scheda Google.

**Castellaneta:**
- per la ricerca col nome del paese Google mostra la pagina della Marina e non quella del paese;
- quella del paese, con il title nuovo, non è stata riletta dal 03/10;
- vedi la richiesta T2 nel brief.

## 4. Dati del Competitor: validazione SEO
**Il Competitor ha lavorato su DuckDuckGo.** Io ho controllato le stesse ricerche su Google, con SerpApi e Search Console.

### A) Test del title "Social media manager a {paese}": approvato, con correzioni
- **Google conferma il problema.**
  - Su "social media manager {paese}" per 9 paesi del lotto 8, InLab è nei primi 9 solo a San Marzano (3ª).
  - In Search Console, in 3 mesi, le ricerche "social media manager" hanno dato 2 impressioni, contro 18 per "social media marketing".
  - In Italia "social media manager" è la ricerca più cercata (Trends, 12/11: 70 contro 22 di "gestione social").
- **Rischio "pagine in serie":** nessun aumento. Cambia solo il title, che è già diverso per ogni paese; il testo della pagina resta uguale e il testo comune resta sotto il 30% (R9).
- **Correzione:** il title tiene anche "gestione social", per non perdere quella ricerca:
  > "Social media manager a {paese}: gestione social | InLab"
- **Gruppi:**
  - test: Tricase, Giovinazzo, Rutigliano, Maruggio, Irsina;
  - controllo: San Marzano, Oria, Bisceglie, Rotondella.
  - Castrignano è escluso perché la pagina gestione social non è indicizzata.
- **Misura prima (Google, SerpApi, 30/11):**
  - test 0/5 nei primi 9;
  - controllo 1/4 (San Marzano 3ª).
- **Obiettivo:** test nei primi 10 in almeno 3 su 5 entro il 28/12, e meglio del controllo.
- Va nel brief del lotto 9, punto T1.

### B) Santa Maria di Leuca
- La pagina agenzia `castrignano-del-capo`, con title "Agenzia di comunicazione a Santa Maria di Leuca", **è indicizzata**.
- La pagina gestione social **non è ancora stata scaricata**: va chiesta l'indicizzazione (Nicola).
- Rimisura il 14/12.

### C) San Marzano e Maruggio
- **Maruggio:** pagina agenzia indicizzata. L'obiettivo dei primi 3 entro il 14/12 è ragionevole.
- **San Marzano:** pagina agenzia **non ancora scaricata**. Prima serve l'indicizzazione (richiesta di Nicola). L'obiettivo dei primi 3 va spostato al **28/12**.

## 5. Per il Blog: cosa funziona
Search Console, dal 31/10 al 27/11, confrontato con il periodo dal 03/10 al 30/10.

| Articolo | Impressioni | Clic | Posizione | Prima: impressioni / clic |
|---|---|---|---|---|
| `reel-o-post-cosa-pubblicare-instagram` | 285 | 0 | 7,6 | 231 / 0 |
| `sponsorizzate-instagram-attivita-locali` | 78 | 1 | 6,1 | 27 / 0 |
| `rebranding-attivita-commerciale` | 35 | 1 | 4,9 | 0 / 0 |
| `idee-reel-ristoranti` | 31 | 0 | 10,4 | 20 / 0 |
| `servizio-fotografico-ristoranti` | 29 | 1 | 11,6 | 0 / 0 |
| `instagram-su-google-seo-profilo` | 16 | 2 | 4,4 | 0 / 0 |
| `tracking-pixel-email-garante` | 8 | 0 | 7,9 | 326 / 5 |

- **Query vicine alla pagina 1:**
  - "reel per ristoranti", posizione 12,2, già aggiornato il 25/11: lo misuro il 23/12;
  - **"servizi fotografici per ristoranti"**, posizione 13,0: prossimo articolo da aggiornare.
- **Da aggiornare:** `servizio-fotografico-ristoranti`, secondo §12 punto 6:
  - title più vicino a "servizi fotografici per ristoranti";
  - risposta subito;
  - un esempio di cliente ristoratore.
- **Argomenti richiesti che non abbiamo:** non disponibile, nessuna ricerca ripetuta senza pagina.
- **Sessioni da AI, novembre (GA4):** 4 da chatgpt.com.
- **Ritmo del blog:**
  - novembre: 10 articoli, sopra l'obiettivo di 8;
  - recupero del 27/11 nella PR #145 (ottica + novità core update), ferma come le altre finché le regole Firestore non sono sistemate;
- totale di novembre secondo il Blog: 12 articoli e 2 aggiornamenti;
- `servizio-fotografico-ristoranti` sarà aggiornato l'11/12.

## Esiti delle misure precedenti
| Richiesta | Esito |
|---|---|
| R9, testo comune delle pagine agenzia (16/11) | **da riprovare:** la maggior parte delle pagine non è stata riletta da Google. Rimisuro dopo T3 e le richieste di indicizzazione |
| Lotto 8 (23/11): obiettivo più della metà indicizzata | **funzionato:** 16/20 in una settimana |
| Tempi dei risultati (23/11) | testi online (S1, gsFaq e B1-B6); nessun effetto SEO atteso |

## Tre righe
- **Cosa ho imparato:**
  - prima di giudicare una modifica controllo la data dell'ultima scansione;
  - Google aveva letto Castellaneta il 03/10, quindi un mese di "risultati" di modifiche fatte dopo non dice niente.
- **Cosa cambio:** in ogni analisi controllo quante pagine modificate sono state riscansionate e propongo la richiesta di indicizzazione delle più importanti subito dopo ogni modifica.
- **Cosa insegno a un collega (Sito Inlab):** una `lastmod` vera in sitemap fa riscansionare a Google le pagine cambiate. Se fosse falsa, per esempio sempre la data della build, Google smetterebbe di fidarsi.
