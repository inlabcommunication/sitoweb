# Linee guida del blog InLab

Manuale per chi scrive gli articoli del blog di InLab Communication.
Lo cura il **responsabile SEO**: lo aggiorna in base ai dati di Google Analytics e
Search Console. Va letto per intero prima di scrivere e riletto quando cambia
(la data dell'ultima modifica è in fondo).

**Obiettivo del blog:** far trovare InLab su Google alle persone e alle aziende
che cercano quello che facciamo, soprattutto in provincia di Taranto e in Puglia,
e portarle a **chiederci un preventivo**. Un articolo che riceve visite ma non
porta nessuno verso i servizi o i contatti ha fatto solo metà del lavoro.

---

## 1. Come lavoriamo insieme

| Chi | Cosa fa |
|---|---|
| **Responsabile SEO** | Analizza i dati ogni settimana, decide le priorità, assegna gli articoli con la parola chiave, controlla il risultato, cura la SEO tecnica del sito (codice, sitemap, dati strutturati, velocità). |
| **Addetto al blog** | Scrive gli articoli nuovi e aggiorna quelli vecchi seguendo queste linee guida e il brief della settimana. Non modifica il codice del sito, a parte il file degli articoli (`src/data/blogSeed.ts`). |

**Ogni settimana:**

1. Il responsabile SEO pubblica il brief in `docs/seo/brief/AAAA-MM-GG.md`.
2. L'addetto al blog lo legge e lavora **nell'ordine di priorità** indicato.
3. Alla fine compila la sezione **"Resoconto dell'addetto al blog"** in fondo al
   brief: cosa ha fatto, cosa no e perché, dubbi, idee.
4. La settimana dopo il responsabile misura i risultati e aggiorna brief e linee guida.

### Dove si scrivono gli articoli (regola tecnica, non negoziabile)
Il sito legge gli articoli **solo** da due posti:
1. `src/data/blogSeed.ts`, l'array `BLOG_SEED` (formato `BlogPost`);
2. la dashboard `/admin` → Blog (collezione Firestore `blog_posts`).

I file in `content/blog/*.md` **non vengono letti dal sito**: un articolo scritto
solo lì non va online. Si può usare `content/blog/` come bozza, ma l'articolo
è consegnato solo quando si trova in `BLOG_SEED`. Se serve un campo che
`BlogPost` non ha, chiedilo nel resoconto: lo aggiunge il responsabile SEO.

### Due tipi di articolo
- **Evergreen (priorità):** guide che rispondono a ricerche stabili nel tempo
  (costi, "come fare", confronti). Le assegna il responsabile SEO nel brief, in
  base ai dati.
- **Novità:** aggiornamenti di Meta, Google, TikTok, normative. Nascono dal
  monitoraggio delle fonti descritto in `docs/blog-brief.md` (classificazione
  A/B/C). Si pubblicano solo per notizie A o B forti, e **solo dopo** aver
  completato i compiti di priorità 1 del brief in corso.

**Le indicazioni si basano sui dati, non sui gusti personali.** Ogni richiesta del
responsabile SEO deve indicare da dove nasce: numeri di Google Analytics o Search
Console, analisi dei risultati su Google, regole di Google o queste linee guida.
Una richiesta senza motivazione si può contestare. Allo stesso modo, anche le
proposte dell'addetto al blog vanno motivate con dati o ricerche.

Se un'indicazione non è chiara o pensi che sia sbagliata, scrivilo nel resoconto:
non ignorarla in silenzio.

---

## 2. A chi scriviamo

- **Titolari di attività locali** in provincia di Taranto (Castellaneta, Palagiano,
  Palagianello, Massafra, Mottola, Laterza, Ginosa, Taranto) e in Puglia:
  ristoranti, bar, negozi, studi medici e dentistici, centri estetici,
  palestre, artigiani, professionisti.
- **Piccole e medie imprese** che vogliono crescere online ma non hanno un reparto
  marketing.
- Non sono esperti di marketing: niente gergo non spiegato. Se scrivi "CTR",
  "funnel" o "lead", spiega cosa sono la prima volta.
- Hanno poco tempo e vogliono sapere: **quanto costa, quanto tempo serve, cosa
  ottengo, come scelgo, cosa posso fare da solo.**

Tono: diretto, concreto, amichevole, competente. Si dà del "tu". Niente promesse
di risultati garantiti.

---

## 3. Prima di scrivere: la parola chiave

Ogni articolo ha **una parola chiave principale** (assegnata nel brief) e 3-6
**parole chiave secondarie** (sinonimi, varianti, domande collegate).

- **Un articolo = una ricerca.** Due articoli che puntano alla stessa parola chiave
  si fanno concorrenza su Google (si chiama *cannibalizzazione*). Prima di
  proporre un argomento controlla la **mappa delle parole chiave** (sezione 10).
- **Capisci cosa vuole chi cerca** (l'*intento di ricerca*):
  - *informativo* ("come fare reel per un ristorante") → guida pratica passo passo;
  - *di confronto* ("agenzia social o social media manager freelance") → pro e
    contro, tabella, consiglio finale onesto;
  - *di costo* ("quanto costa un sito web") → fasce di prezzo reali, da cosa
    dipendono, esempi;
  - *locale/commerciale* ("agenzia social Taranto") → questo lo coprono le pagine
    dei servizi, **non il blog**: il blog deve linkarle.
- **Guarda cosa c'è già su Google** per quella ricerca: leggi i primi 5 risultati
  e scrivi qualcosa di **più utile, più concreto e più aggiornato**. Non copiarli:
  aggiungi quello che manca a loro.

---

## 4. Struttura dell'articolo

### Lunghezza
- **Minimo 1.200 parole** per le guide, **1.500-2.200** per gli argomenti
  competitivi (costi, confronti, guide complete).
- La lunghezza serve a **rispondere a tutte le domande** di chi cerca, non a
  riempire. Ogni paragrafo deve aggiungere qualcosa.

### Schema da seguire

1. **Introduzione (60-120 parole).** La parola chiave principale compare nelle
   **prime 2 frasi**. Dì subito il problema del lettore e cosa troverà
   nell'articolo. Niente frasi generiche come "Nel mondo di oggi i social sono
   importanti".
2. **Risposta breve subito.** Se l'articolo risponde a una domanda ("quanto costa…",
   "meglio X o Y…"), metti la risposta in 2-3 frasi in **grassetto** all'inizio.
   Google spesso la mostra in evidenza.
3. **Corpo diviso in sezioni `##`** (5-8 sezioni), con sottosezioni `###` quando
   servono. I titoli delle sezioni sono **frasi chiare che contengono varianti
   della parola chiave o domande reali**, non titoli creativi e vaghi.
4. **Almeno un elemento pratico:** elenco di passaggi, checklist, esempio con
   numeri, errore comune da evitare, esempio di un'attività reale del territorio.
5. **Esperienza InLab.** Almeno un paragrafo con qualcosa che **solo noi possiamo
   dire**: un caso reale (Paresteta, Studio Ricciardi, altri clienti), un dato dei
   nostri progetti, cosa abbiamo imparato lavorando con attività locali. È quello
   che distingue un articolo nostro da uno generico scritto da un'AI.
6. **Sezione `## Domande frequenti`** con 3-5 domande reali (formulate come le
   scriverebbe una persona su Google) e risposte di 2-4 frasi.
7. **Chiusura con invito all'azione:** link al servizio collegato + link a
   `/contatti`, con una frase concreta ("Raccontaci la tua attività: in 24 ore ti
   diciamo da dove partiremmo").

### Formattazione disponibile
Il sito supporta **solo** questa sintassi (il resto viene mostrato come testo):

- `## Titolo` e `### Sottotitolo` (anche `####`). **Mai `#`**: il titolo principale
  (H1) è il campo `title`.
- `**grassetto**`, `*corsivo*`
- `[testo del link](/pagina)` per i link interni, `[testo](https://...)` per quelli esterni
- `- elenco puntato` e `1. elenco numerato`
- `> citazione`
- `![descrizione dell'immagine](https://...)` **su una riga da sola**
- `---` per una linea di separazione

**Non supportati:** tabelle, codice, HTML. Una tabella in Markdown (`| … |`) sul
sito compare come righe di testo con le barre verticali: è un errore visibile.
Al posto delle tabelle usa elenchi come "**YouTube:** 41,2 milioni (-2,4%)" oppure
"**Opzione A:** … / **Opzione B:** …".

Paragrafi corti (2-4 righe da telefono). Il grassetto va sui concetti chiave,
non su frasi intere ogni due righe.

---

## 5. Campi SEO (obbligatori)

| Campo | Regole |
|---|---|
| `slug` | minuscolo, parole separate da `-`, **3-6 parole**, contiene la parola chiave, niente date né parole inutili (`il`, `di`, `e`). Es. `quanto-costa-gestione-social`. **Non si cambia mai dopo la pubblicazione.** |
| `title` (H1) | chiaro e specifico, contiene la parola chiave, può essere lungo. Promette un beneficio concreto. |
| `seoTitle` | **massimo 60 caratteri** (spazi inclusi). Parola chiave **all'inizio**, chiusura ` \| InLab`. Deve invogliare al clic: numero, anno, "guida", "esempi", "costi". |
| `seoDescription` | **140-155 caratteri**. Contiene la parola chiave, dice cosa si impara e invita a leggere. Non ripete il titolo. |
| `excerpt` | 1-2 frasi (max ~200 caratteri) per l'anteprima nel blog. |
| `category` | una tra: `Social media`, `Video & Reel`, `Siti web`, `Strategia`, `Advertising`. |
| `tags` | 3-6 tag, in minuscolo, riutilizzando quelli già esistenti quando possibile. |
| `author` | `Nicola Carpignano` (strategia, social, advertising, dati) o `Ilaria Gemma` (video, foto, contenuti visivi). |
| `date` | data **reale** di pubblicazione (`AAAA-MM-GG`). Non pubblicare più articoli con la stessa data se non sono usciti davvero insieme. **Non si cambia** quando si aggiorna l'articolo. |
| `updated` | data dell'ultimo aggiornamento **sostanziale** (`AAAA-MM-GG`): nuove sezioni, dati aggiornati, riscrittura. Non per un refuso. **Non si mette sugli articoli nuovi.** Google la legge come data di modifica e la sitemap la usa come data dell'ultima modifica. |
| `cover` | **obbligatoria.** Percorso (es. `/blog/<slug>/cover.jpg`) o URL. **JPG 1600×900 (16:9)** generata con `tools/blog-images`, < 250 KB. È anche l'immagine di anteprima sui social: il JPG è letto da tutte le piattaforme e Google consiglia immagini larghe almeno 1200 px. Tieni testo e soggetto lontani dai bordi (circa 40 px). |
| `coverAlt` | descrizione concreta della copertina (cosa si vede), 8-15 parole. Se manca si usa il titolo, ma va sempre compilata. |

Conta sempre i caratteri di `seoTitle` e `seoDescription` prima di consegnare.

---

## 6. Link

- **Interni, 3-6 per articolo:**
  - **1 link obbligatorio al servizio collegato** (tabella in sezione 10), con un
    testo del link descrittivo: "[gestione social per aziende](/gestione-social)",
    **mai** "clicca qui".
  - 1-3 link ad **altri articoli del blog** sull'argomento.
  - 1 link a un **caso studio** quando pertinente (`/casi-studio/paresteta`,
    `/casi-studio/ricciardi`).
  - 1 link a `/contatti` nella chiusura.
  - Quando parli di una città, puoi linkare la pagina locale del servizio:
    `/gestione-social-taranto`, `/siti-web-mottola`, ecc. (formato
    `/{servizio}-{città}`, città in minuscolo).
- **Quando pubblichi un articolo nuovo, aggiungi un link verso di lui in almeno
  1 articolo già esistente** dello stesso argomento. Un articolo senza link che
  arrivano verso di lui è difficile da trovare anche per Google.
- **Esterni:** 1-2 per articolo verso fonti autorevoli (documentazione ufficiale di
  Meta, Google, Instagram, ISTAT, studi di settore) quando citi un dato. Mai verso
  concorrenti.

---

## 7. Qualità ed E-E-A-T (esperienza, competenza, autorevolezza, affidabilità)

Google premia i contenuti scritti da chi ha **esperienza vera**. Quindi:

- **Niente contenuto generico.** Se una frase potrebbe stare nel blog di qualsiasi
  agenzia italiana, riscrivila con un esempio, un numero o un caso locale.
- **Dati solo se veri e con la fonte.** Non inventare statistiche, percentuali,
  clienti o risultati. Se non hai il dato, spiega il ragionamento.
- **Esempi del territorio:** "un bar a Castellaneta", "uno studio a Massafra", la
  stagionalità del turismo sulla costa di Castellaneta Marina e Ginosa Marina,
  gli eventi locali. Rende l'articolo utile e rafforza la SEO locale.
- **Prezzi: mai i prezzi dei nostri pacchetti.** Indicazione del titolare (Nicola
  Carpignano, 29/09/2026): negli articoli non si pubblicano prezzi, fasce o
  "a partire da" dei servizi InLab. **Si possono citare i prezzi generici**:
  abbonamenti e tariffe di piattaforme e strumenti (Meta One, messaggi WhatsApp
  Business, un software) e dati di mercato, sempre con la fonte e la data.
  Quando il lettore si chiede quanto costa un nostro servizio, spiega **da cosa
  dipende il costo** e **come confrontare due preventivi**, poi invita a
  chiedere un preventivo.
- **Casi dei clienti: per ora restano come sono.** Il titolare preparerà casi
  studio completi (29/09/2026). Fino ad allora cita i clienti solo con quello
  che c'è già nelle schede `/cliente/...` e nei casi studio, senza aggiungere
  dettagli o numeri, e non chiedere informazioni sui clienti.
- **Aggiornamento:** se una piattaforma cambia (nuove funzioni di Instagram, nuove
  regole di Meta Ads), l'articolo va aggiornato. Scrivi l'anno nel testo solo
  se lo aggiorneremo davvero.
- Rileggi: niente errori di battitura, frasi lunghe più di 25-30 parole, ripetizioni.

---

## 8. Immagini

**Compito fisso dell'addetto al blog, a ogni articolo nuovo o aggiornato**, prima
della consegna e senza aspettare l'analisi del responsabile SEO: tutte le
immagini dell'articolo (copertina e interne) rispettano le regole qui sotto,
cioè nome del file, testo alternativo, peso e metadati IPTC. Il responsabile
SEO lo controlla a ogni analisi.

- **Copertina obbligatoria** per ogni articolo (vedi sezione 5).
- 1 immagine ogni ~400 parole negli articoli lunghi: screenshot di esempio,
  schemi, foto dei nostri lavori (con autorizzazione del cliente).
- Il testo tra le parentesi quadre `![...]` diventa la **didascalia e il testo
  alternativo**: descrivi davvero l'immagine e, quando è naturale, includi la
  parola chiave. Es. `![Esempio di piano editoriale mensile per un ristorante](…)`.
- **Nomi dei file descrittivi**, in minuscolo con i trattini:
  `piano-editoriale-ristorante.webp`, non `IMG_2034.jpg` né `immagine1.webp`.
  La copertina può restare `cover.jpg` perché la cartella ha già lo slug
  (`/blog/<slug>/cover.jpg`).
- **Testo alternativo** (`coverAlt` e `![...]`): descrive cosa si vede, 8-15
  parole, in italiano, senza "immagine di" o "foto di" all'inizio e senza
  ripetere la stessa parola chiave in ogni immagine. Se nell'immagine c'è del
  testo (un'infografica), il testo alternativo ne riassume il contenuto.
- **Didascalia utile:** il testo attorno all'immagine conta quanto il testo
  alternativo. Metti l'immagine vicino al paragrafo che la spiega.
- **Formato e peso:** copertina JPG 1600×900 sotto i 250 KB; immagini interne
  in WebP sotto i 150 KB, larghe al massimo 1600 px.
- **Dati dell'autore nel file** (metadati IPTC: autore "InLab Communication",
  copyright "© InLab Communication"): Google Immagini li mostra come crediti.
  Li inserisce lo strumento `tools/blog-images`.
- Solo immagini nostre, create da noi o con licenza libera. Mai immagini prese
  da Google.

---

## 9. Checklist prima di pubblicare

- [ ] Parola chiave principale assegnata e **non già usata** da un altro articolo
- [ ] Parola chiave nel `title`, nel `seoTitle`, nello `slug`, nelle prime 2 frasi e in almeno un `##` (la frase esatta o quasi, non solo una parola)
- [ ] `seoTitle` ≤ 60 caratteri, `seoDescription` 140-155 caratteri
- [ ] Almeno 1.200 parole, 5-8 sezioni `##`
- [ ] Risposta breve all'inizio (se l'articolo risponde a una domanda)
- [ ] Almeno un esempio concreto o locale + un paragrafo di esperienza InLab
- [ ] Sezione `## Domande frequenti` con 3-5 domande
- [ ] Link al servizio collegato + 1-3 articoli + `/contatti`
- [ ] Aggiunto un link verso il nuovo articolo in un articolo esistente
- [ ] Articolo inserito in `src/data/blogSeed.ts` (non solo in `content/blog/`)
- [ ] Copertina presente con `coverAlt` di 8-15 parole, immagini con descrizione, nomi dei file descrittivi, pesi nei limiti (sezione 8)
- [ ] Se è un aggiornamento: `updated` compilato, `date` e `slug` invariati. Se è nuovo: niente `updated`
- [ ] Nessun dato inventato, nessuna promessa di risultati garantiti
- [ ] Solo la sintassi supportata (niente `#`, tabelle, HTML)
- [ ] Data reale, autore giusto, categoria e tag corretti
- [ ] Riletto da telefono: paragrafi corti, niente muri di testo

---

## 10. Mappa servizi e parole chiave

Ogni articolo deve portare verso **uno** di questi servizi. La colonna "Già
coperte" evita i doppioni. **La aggiorna il responsabile SEO** a ogni analisi.
L'addetto al blog segnala nel resoconto la parola chiave di ogni articolo
nuovo, ma non modifica questo file.

| Servizio | Pagina | Argomenti per il blog | Già coperte (parola chiave → articolo) |
|---|---|---|---|
| Gestione Social | `/gestione-social` | costi, cosa include, come scegliere, piano editoriale, social per settore (ristoranti, dentisti, negozi…) | *gestione social per attività locali* → `gestione-social-attivita-locale-cosa-include`; *quante volte pubblicare sui social* → `quante-volte-pubblicare-social`; *Meta One aziende* → `meta-one-aziende`; *social media manager Taranto* → `social-media-manager-taranto`; *Instagram su Google* → `instagram-su-google-seo-profilo` (27/10); *social Natale attività locali* → `social-natale-attivita-locali` (30/10); *marketing masserie* → `marketing-masserie-strutture-ricettive-puglia` (27/10) |
| Video & Reels | `/video` | idee per reel per settore, come girare reel, durata, trend, reel vs post | *reel o post Instagram* → `reel-o-post-cosa-pubblicare-instagram`; *idee reel per ristoranti* → `idee-reel-ristoranti`; *SEO su TikTok* → `seo-tiktok-search-ads` |
| Siti Web & Web App | `/siti-web` | costi di un sito, sito vs social, SEO locale, scheda Google, e-commerce, landing page | *sito web per attività locali* → `sito-web-o-solo-social-attivita-locale`; *Google Business Profile GA4* → `google-business-profile-ga4`; *report AI Overviews Search Console* → `ai-overviews-search-console-report`; *SEO per AI Overviews / GEO* → `seo-ai-overviews-geo-google`; *recensioni Google* → `recensioni-google-come-chiederle-rispondere`; *accessibilità sito web / European Accessibility Act* → `accessibilita-sito-web-european-accessibility-act`; *vendere prodotti tipici online* → `vendere-prodotti-tipici-pugliesi-online` (30/10) |
| Meta Ads | `/meta-ads` | quanto investire, sponsorizzate Instagram, errori comuni, campagne per attività locali | *sponsorizzate Instagram per attività locali* → `sponsorizzate-instagram-attivita-locali`; *Meta Ads 2026* → `meta-ads-creativita-advantage` |
| Automazioni AI | `/automazioni-ai` | chatbot per attività locali, risposte automatiche WhatsApp/Instagram, AI per piccole imprese | *WhatsApp Business AI* → `whatsapp-business-ai`; *contenuti AI obblighi / AI Act* → `contenuti-ai-obblighi-ai-act` |
| Agenzia (pagine città, nessun servizio singolo) | `/agenzia-comunicazione-taranto` e le altre `/agenzia-comunicazione-{città}` | come scegliere un'agenzia in una città, lavorare con un'agenzia locale | *agenzia di comunicazione Taranto* → `agenzia-comunicazione-taranto-come-scegliere` |
| Email e newsletter (nessuna pagina dedicata) | `/siti-web` come servizio principale, `/automazioni-ai` come secondario | newsletter, privacy delle email, moduli di iscrizione | *tracking pixel email Garante* → `tracking-pixel-email-garante` |
| Foto & Shooting | `/shooting` | shooting per ristoranti/prodotti, foto per i social, come prepararsi a uno shooting | *servizio fotografico per ristoranti* → `servizio-fotografico-ristoranti` |
| Branding & Identità | `/branding` | logo, rebranding, identità visiva, nome dell'attività (caso Paresteta) | *rebranding attività commerciale* → `rebranding-attivita-commerciale` |

**Articoli aggiunti alla mappa il 30/11** (parola chiave → articolo):
- **Gestione Social:**
  - *quanto costa un social media manager* → `quanto-costa-social-media-manager-puglia`;
  - *social media per ristoranti* → `social-media-ristoranti-provincia-taranto`;
  - *social media per pasticcerie* → `social-pasticcerie-gelaterie-provincia-taranto`;
  - *social come investimento* → `social-investimento-risultati-clienti`.
- **Siti Web:** *quanto costa un sito web* → `quanto-costa-sito-web-attivita-locale-puglia`.
- **Agenzia e Meta Ads:** *pubblicizzare un'attività locale* → `pubblicizzare-attivita-locale-provincia-taranto`.
- **Gestione Social, 01/12:**
  - *social media per ottica* → `social-negozi-ottica-provincia-taranto`;
  - *agenzia o freelance social media* → `agenzia-o-freelance-social-attivita-locale`.
  - Le sezioni "come scegliere" e "freelance" di `gestione-social-attivita-locale-cosa-include` e `quanto-costa-social-media-manager-puglia` sono state accorciate e rimandano a questo articolo: non scriverne un altro sullo stesso tema.
- **Gestione Social, 04/12:** *social ristorante natale* → `social-ristoranti-natale-capodanno-taranto`. Stagionale: da aggiornare a novembre 2027.
- **Siti Web / GEO, 08/12:** *come sapere se chatgpt conosce la tua attività* → `come-sapere-se-chatgpt-conosce-la-tua-attivita` (GEO 1). Tenerlo distinto da `seo-ai-overviews-geo-google` (cosa dice Google) e da `ai-overviews-search-console-report` (misurare).
- **Video & Reels, 11/12:** *reel per officine* → `reel-officine-autoricambi-taranto`. Tenerlo distinto da `idee-reel-ristoranti` (altro settore).
- **Siti Web / GEO 2, 19/12:** *visite da chatgpt google analytics* → `visite-chatgpt-gemini-ga4-canale-ai-assistant`. Misura le visite dall'AI; tenerlo distinto da `come-sapere-se-chatgpt-conosce-la-tua-attivita` (se l'AI ti conosce) e da `google-business-profile-ga4`.
- **Gestione Social, 21/12:** *instagram o tiktok attività locale* → `instagram-o-tiktok-attivita-locale-puglia`.
- **Agenzia + zona, 23/12:** *comunicazione attività polignano monopoli* → `comunicare-attivita-polignano-monopoli` (linka /agenzia-comunicazione-polignano-a-mare).
- **Novità / GEO, 12/12:** *muse meta italia* → `muse-meta-agente-ai-attivita-locale`. Tenerlo distinto da `come-sapere-se-chatgpt-conosce-la-tua-attivita` (qui: agente che agisce sui siti, non che li descrive).
- **Novità:** *core update google novembre 2026* → `google-novembre-2026-core-update-scheda-attivita-locale`.

**Coppie da tenere distinte** (argomenti vicini: ognuna ha il suo intento, non
scrivere un terzo articolo sullo stesso tema senza chiederlo nel resoconto):
- `sponsorizzate-instagram-attivita-locali` (guida pratica) ↔ `meta-ads-creativita-advantage` (novità 2026);
- `ai-overviews-search-console-report` (misurare) ↔ `seo-ai-overviews-geo-google` (ottimizzare);
- `google-business-profile-ga4` (misurare la scheda con GA4) ↔ `recensioni-google-come-chiederle-rispondere` (ottenere e gestire le recensioni);
- `gestione-social-attivita-locale-cosa-include` contiene già "come scegliere" e
  "domande da fare prima di scegliere": un articolo nuovo su *come scegliere un
  social media manager* rischia di fargli concorrenza;
- `social-media-manager-taranto` (la figura professionale, locale) ↔ `gestione-social-attivita-locale-cosa-include` (cosa comprende il servizio);
- `agenzia-comunicazione-taranto-come-scegliere` (articolo informativo) ↔ la pagina `/agenzia-comunicazione-taranto` (pagina commerciale): l'articolo non deve avere un title che inizia come quello della pagina.

Casi studio da citare: `/casi-studio/paresteta` (rebranding e lancio di un'attività
locale), `/casi-studio/ricciardi` (sito, lead generation e social per uno studio
dentistico).

---

## 11. Cosa abbiamo imparato (da dati, ricerche e regole di Google)

- **FAQ e risultati di Google.** Dall'agosto 2023 Google mostra le FAQ come
  risultato arricchito solo per siti governativi e sanitari autorevoli (Google
  Search Central, annuncio sui risultati FAQ e HowTo). Per questo il sito non
  genera lo schema FAQPage. La sezione `## Domande frequenti` resta
  obbligatoria: risponde alle domande reali dei lettori e aiuta a comparire
  nelle risposte AI e nella sezione "Altre domande".
- **Siti creati dalla scheda Google.** Google li ha chiusi nel 2024: alcuni
  risultati tra i primi lo danno ancora per possibile. Controlla sempre la
  data delle informazioni che trovi nei primi risultati (segnalato
  dall'addetto al blog, 28/09/2026).
- **Il nostro vantaggio sui primi risultati.** Per i temi social e ads i primi
  risultati italiani sono blog di agenzie e freelance con consigli generici. Ci
  distinguiamo con esempi del territorio e casi reali con clienti nominati
  (segnalato dall'addetto al blog, 28/09/2026). Da confermare con i dati di
  Search Console.

---

*Ultimo aggiornamento: 29 settembre 2026, responsabile SEO. Versione 2: regola
sui prezzi, copertine JPG 16:9, tabelle, `updated` solo sugli aggiornamenti,
coppie di articoli vicini, sezione 11. Google Analytics e Search Console sono
collegati dal 28/09/2026: le priorità dei prossimi brief nasceranno dai loro dati.*

---

## 11. Regole dal 26/10/2026 (decise da Nicola su proposta SEO)

**Dati che le motivano** (Search Console, 27/09–26/10):
- **Articoli su Google:** 21 pubblicati, 11 indicizzati, 7 in attesa, 3 bloccati da un errore noindex (segnalato a Sito Inlab).
- **Peso sul sito:** il blog fa **23 impressioni su 517** e **2 clic su 40**.
- **Articoli che compaiono su Google:** solo 3. "reel-o-post" in posizione 7,6; "tracking-pixel" in posizione 5,8 con 2 clic; "meta-ads" in posizione 6.
- **Conclusione:** gli argomenti nazionali e generici ("reel o post", "Meta Ads 2026", "recensioni Google") hanno troppa concorrenza per un sito giovane. Quando un articolo esce, però, esce in prima pagina.

**Le regole**
1. **Almeno 5 articoli su 8 al mese con un aggancio locale.**
   - Il territorio sta nel titolo, oppure nella keyword: Taranto, provincia di Taranto, Puglia, Salento, Valle d'Itria, Murgia, costa ionica, Basilicata.
   - Esempi di formato: "Social media per ristoranti in provincia di Taranto", "Come promuovere un lido sulla costa ionica", "Fotografo per matrimoni in masseria in Puglia", "Sito web per uno studio dentistico in Puglia".
2. **Ogni articolo linka 2-3 pagine città** `/agenzia-comunicazione-{paese}` o `/gestione-social-{paese}`, quelle coerenti con il tema.
   - Le città disponibili sono in `/dove-lavoriamo`.
   - Si aggiungono al link del servizio e a 1-2 link ad altri articoli.
3. **Almeno 1 caso cliente reale per articolo**, con link a `/cliente/…` o `/casi-studio/…`.
   - Scegli il cliente coerente con il tema (vedi la mappa clienti sotto).
   - Niente dati o risultati inventati.
4. **1 aggiornamento al mese di un articolo che già esce su Google** (Search Console, posizione 5-20).
   - Cosa aggiornare: sezione nuova, dati aggiornati, FAQ in più, campo `updated`.
   - Priorità oggi: `reel-o-post-cosa-pubblicare-instagram` e `tracking-pixel-email-garante`.
5. **Al massimo 3 articoli su 8 su temi nazionali o di novità** (Meta, Google, normative). Solo se c'è una fonte ufficiale e un aggancio pratico per attività locali.
6. **Ogni articolo ha una FAQ finale** di 2-3 domande, scritte come le farebbe un cliente ("quanto costa…", "quanto tempo serve…"), senza prezzi InLab.

**Mappa clienti per temi** (solo clienti pubblicati):

| Tema | Clienti |
|---|---|
| ristoranti e bar | Sottoscala (Mottola), Casa28 (Castellaneta), Pizzeria Hermitage (Laterza) |
| lidi e mare | Il Paradiso, La Vela (Castellaneta Marina) |
| pasticcerie e gelaterie | Sublime Tentazione (Palagianello), Pasticceria Naturale (Ferrara) |
| masserie ed eventi | Masseria Sacramento (Palagianello), Villa Natia (Mottola) |
| studi professionali e sito | Studio Dentistico Ricciardi (Palagiano) |
| negozi e ottica | Ottica Occhi Blu (Castellaneta), Vision Ottica (Palagianello/Mottola), Arte e Oro (Palagianello) |
| automotive | Nunzio Putignano (Palagiano), DIRAM (Palagianello), Splashcar (Laterza), Inox Racing Puglia |
| immobiliare | Studio Ventimiglia (Castellaneta) |
| prodotti tipici ed e-commerce | Olio Vanessa (Castellaneta), Tacco (vini, Shopify) |
| sport | Match Point (Castellaneta) |
| energia | Emmesse (Taranto) |
| rebranding e lancio | Paresteta (Ginosa) |

**Argomenti locali pronti** (non ancora coperti nella §10):
1. Social media per ristoranti in provincia di Taranto (gestione social; Sottoscala, Casa28; Taranto, Mottola, Castellaneta)
2. Come promuovere un lido sulla costa ionica (meta-ads; Il Paradiso, La Vela; Castellaneta Marina, Ginosa, Pulsano, Nardò)
3. Video per agenzie immobiliari in Puglia (video; Studio Ventimiglia; Castellaneta, Taranto, Bari)
4. Sito web per studi dentistici e medici in Puglia (siti-web; Ricciardi; Palagiano, Acquaviva, Altamura)
5. Comunicazione per pasticcerie e gelaterie (gestione social; Sublime Tentazione, Pasticceria Naturale; Palagianello, Ferrara, Ceglie Messapica)
6. Matrimoni ed eventi in masseria: come promuovere una location in Puglia (shooting/video; Villa Natia, Masseria Sacramento; Mottola, Conversano, Fasano)
7. Marketing per officine e autoricambi (video; Nunzio Putignano, DIRAM, Splashcar; Palagiano, Palagianello, Laterza)
8. Turismo in Valle d'Itria: social per B&B e case vacanza (gestione social; Alberobello, Locorotondo, Ostuni, Cisternino)
9. Comunicazione per negozi di ottica (gestione social; Occhi Blu, Vision Ottica; Castellaneta, Mottola, Palagianello)
10. Social media manager a Lecce e nel Salento: cosa fa e come sceglierlo (gestione social; Lecce, Nardò, Gallipoli). Va tenuto distinto da `social-media-manager-taranto`: l'esempio dev'essere diverso.

## 12. Come vincere le ricerche: cosa ci insegnano i dati di fine ottobre (03/11/2026)

**Il caso di "differenza tra post e reel":**
- Il 26-30/10 Google ha provato `reel-o-post-cosa-pubblicare-instagram` in prima pagina (posizione 6-8, 231 impressioni). Poi l'ha tolto.
- `tracking-pixel-email-garante` ha fatto lo stesso: 328 impressioni, poi 0.
- È la prova che Google fa agli articoli nuovi: li mette in alto qualche giorno e guarda se la gente clicca e resta.
- I concorrenti su quella ricerca sono articoli generici, spesso tradotti dall'inglese. Si possono battere con una risposta più chiara e un esempio vero.

**Regole per ogni articolo (in aggiunta alla §11):**
1. **Risposta subito.** Nelle prime 2 righe c'è la risposta diretta alla domanda del titolo, in 40-50 parole. È la parte che Google e le AI riprendono.
2. **Una tabella o un elenco di confronto** quando l'argomento lo permette (post o reel, prezzi che dipendono da…, fasi). Senza cifre sui servizi InLab.
3. **Un esempio vero** di un cliente o del territorio, con il link alla scheda cliente o alla pagina del paese.
4. **Titolo uguale alla ricerca.** Il title contiene la frase che la gente scrive su Google. Esempio: "Differenza tra post e reel su Instagram: quale usare", non un titolo creativo.
5. **FAQ: 3 domande prese dalle ricerche vere.** Varianti da Search Console o dai suggerimenti di Google: "che differenza c'è tra…", "meglio post o reel…".
6. **Aggiornamento dopo la prova.** Se un articolo prende impressioni e poi sparisce, entro 2 settimane va aggiornato:
   - risposta più chiara in apertura;
   - un esempio in più;
   - FAQ dalle query viste;
   - dateModified aggiornata.
   Gli articoli da aggiornare li segnala la SEO.
7. **Date vere nei dati strutturati.** datePublished è la data di uscita, dateModified quella dell'ultimo aggiornamento. Verificato il 03/11: il codice le gestisce già bene; i 15 articoli del 28/09 sono usciti davvero quel giorno.
8. **Link alle pagine città che scendono:** `/agenzia-comunicazione-castellaneta`, `/agenzia-comunicazione-massafra`, `/agenzia-comunicazione-bari`. Oggi nessun articolo le collega.

## 13. Tempi dei risultati: cosa scrivere (decisione di Nicola, 23/11/2026)

**Non scrivere mai:**
- "servono alcuni mesi";
- "ci vogliono 4-6 mesi";
- "almeno tre mesi";
- "nei primi mesi";
- frasi simili riferite ai risultati di social, sponsorizzate o comunicazione.

**Il messaggio di InLab:**
- i primi risultati si vedono **già dopo il primo mese** (più persone che vedono i contenuti, più interazioni, i primi messaggi o richieste);
- poi crescono con la **continuità**;
- i social sono un **investimento, non una spesa**: chi pensa di fermarsi dopo un mese è meglio che non inizi.

**Limiti:**
- nessun numero garantito ("+50% follower in 30 giorni" no);
- nessun prezzo;
- nessun tempo promesso per le posizioni su Google;
- per la SEO si può dire che è un lavoro che si costruisce nel tempo, senza date.

**Anti-somiglianza:**
- la frase "se pensi di fermarti dopo un mese, meglio non iniziare" è della FAQ di `/gestione-social`: negli articoli si dice lo stesso concetto con parole proprie, diverse in ogni articolo;
- esempi di come variare: "chi smette dopo poche settimane paga senza raccogliere"; "va pensata come un investimento, non come un tentativo di poche settimane".

**Dove serve una prova:** con il link alla scheda cliente, usare i risultati in `docs/seo/RISULTATI-CLIENTI-VERIFICATI.md` (Inox Racing, Sublime Tentazione, Masseria Sacramento, Nunzio Putignano), con le stesse parole.

**Articoli già usciti da correggere:** elenco e testi in `docs/seo/brief/2026-11-23-tempi-risultati.md` (B1-B6).

## 14. Come si presenta InLab (regola di Nicola, 10/12/2026)
- **InLab è lo studio creativo di due liberi professionisti**, con partite IVA distinte:
  - Nicola Carpignano, social media manager;
  - Ilaria Gemma, fotografa.
- **Non si scrive mai** che InLab è un'"agenzia", una "società" o un "team", né si parla di "fondatori", "cofondatori" o "soci". Vale anche per frasi come "la nostra agenzia", "come agenzia" o "i fondatori di InLab".
- **Si può scrivere:**
  - "studio creativo";
  - "Nicola e Ilaria";
  - "due liberi professionisti";
  - "noi".
- **"Agenzia di comunicazione" resta ammessa solo:**
  - come **argomento** dell'articolo, per esempio "come scegliere un'agenzia" o "agenzia o freelance";
  - come **domanda del cliente**, per esempio "cerchi un'agenzia di comunicazione a…?".
- "Team" va bene solo quando parla dei team dei clienti.
- Piano completo: `docs/seo/brief/2026-12-10-identita-studio-creativo.md`.
