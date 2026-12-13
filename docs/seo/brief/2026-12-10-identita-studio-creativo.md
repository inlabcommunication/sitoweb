# Identità: da "agenzia" a "studio creativo" senza perdere le ricerche (10/12/2026)

**Richiesta di Nicola (10/12):**
- InLab non deve definirsi "agenzia di comunicazione": Nicola e Ilaria sono **due freelance, non una società**;
- la descrizione giusta è "studio creativo";
- però InLab deve continuare a uscire su Google per "agenzia", perché le persone cercano "agenzia".

## Dati (Google Trends Italia, 12 mesi, SerpApi, 10/12)
| Ricerca | Interesse settimanale (0-100) |
|---|---|
| agenzia di comunicazione | 46-72 |
| studio di comunicazione | 21-31 |
| agenzia social media | 0-17 |
| studio creativo | 0-6 |

**Search Console, 90 giorni:**
- ricerche con "agenzia": 131 impressioni;
- con "studio": 100, quasi tutte "studio di comunicazione ferrara";
- con "creativo": 0.

## Principio
**"Agenzia di comunicazione" resta la ricerca del cliente, non la nostra definizione.** Nei testi:
- **noi siamo** "studio creativo di comunicazione", con Nicola e Ilaria;
- **il cliente cerca** "un'agenzia di comunicazione", per esempio "Cerchi un'agenzia di comunicazione a {paese}?".

**Restano uguali:**
- gli indirizzi `/agenzia-comunicazione-*`: un URL non è una dichiarazione, e cambiarli farebbe perdere il posizionamento;
- i title delle pagine e la home, in questa fase.

## Fase 1: come ci descriviamo (nessun rischio per il posizionamento)
**Richieste per lo sviluppo: Sito Inlab** (righe di `origin/main` del 10/12). Un commit solo, perché è un unico cambio di identità.

| # | File e riga | Oggi | Nuovo |
|---|---|---|---|
| 1 | `src/App.tsx` r.397 (`AGENCY_DEFINITION`, in "Chi siamo") | "InLab Communication è un'agenzia di comunicazione e digital marketing con sede a Castellaneta, in provincia di Taranto, fondata da Nicola Carpignano e Ilaria Gemma." | "InLab Communication è uno studio creativo di comunicazione e digital marketing con sede a Castellaneta, in provincia di Taranto, fondato da Nicola Carpignano e Ilaria Gemma, due professionisti che seguono di persona ogni cliente." |
| 2 | `scripts/prerender.ts` r.443 (llms.txt) | "InLab Communication è un'agenzia di comunicazione e digital marketing con sede in …, fondata da …" | "InLab Communication è uno studio creativo di comunicazione e digital marketing con sede in …, fondato da Nicola Carpignano e Ilaria Gemma, due professionisti freelance." |
| 3 | `src/seo/routes.ts` r.261 (description del JSON-LD) | "Agenzia di comunicazione con sede a Castellaneta (Taranto): …" | "Studio creativo di comunicazione con sede a Castellaneta (Taranto): …" (il resto uguale) |
| 4 | `src/seo/routes.ts` r.264 (`disambiguatingDescription`) | "InLab Communication è l'agenzia di comunicazione e marketing di Castellaneta, …, fondata da … Non è collegata ad altre realtà …" | "InLab Communication è lo studio creativo di comunicazione e marketing di Castellaneta, …, fondato da … Non è collegato ad altre realtà …" |
| 5 | `src/seo/routes.ts` r.188 (scheda autore Nicola) | "…cofondatore di InLab Communication, l'agenzia di comunicazione con sede a Castellaneta." | "…cofondatore di InLab Communication, lo studio creativo di comunicazione con sede a Castellaneta." |
| 6 | `src/pages/BlogPages.tsx` r.314 (box autore negli articoli) | "Lavora in InLab Communication, agenzia di comunicazione con sede a Castellaneta (TA)." | "Lavora in InLab Communication, studio creativo di comunicazione con sede a Castellaneta (TA)." |
| 7 | `src/App.tsx` r.324 (footer, su tutte le pagine) | "Agenzia di comunicazione con sede a Castellaneta (TA). Strategia, creatività e tecnologia…" | "Studio creativo di comunicazione con sede a Castellaneta (TA). Strategia, creatività e tecnologia…" (il resto uguale) |
| 8 | `src/data/cities.ts` r.120 (intro Castellaneta) | "…per le attività del paese siamo l'agenzia sotto casa." | "…per le attività del paese siamo lo studio creativo sotto casa." |

**Note:**
- Il punto 7 è un testo visibile anche sulla home. Cambia solo una parola nello stesso spazio, ed è una richiesta di Nicola.
- Controllo tecnico: lo `@type` del JSON-LD resta `ProfessionalService` + `LocalBusiness`, che va già bene per due professionisti.
- La `lastmod` cambierà su tutte le pagine per il footer: secondo la regola di Sito Inlab il footer è escluso dal calcolo; va verificato.

## Fase 2: i testi delle pagine paese (rischio basso, dopo la fase 1)
- **Nelle intro delle pagine agenzia** la frase "Siamo uno studio creativo di Castellaneta…" sostituisce le autodefinizioni come agenzia, se ce ne sono. La frase "agenzia di comunicazione" resta come ricerca del cliente, una volta, in forma di domanda.
- **H1 delle pagine città**, oggi "Agenzia di comunicazione e marketing a {paese}": non si tocca in questa fase. Se Nicola vuole toglierlo anche da lì, prima un test su 6 pagine con "Comunicazione e marketing a {paese}: studio creativo InLab", confrontato con le altre, misurato dopo la riscansione.
- **Title su Google:** restano uguali. Il test T4 (title presi dalle ricerche vere: "siti web", "marketing"…) va già nella direzione giusta, perché quasi nessuno contiene "agenzia".

## Fase 3: Scheda Google
- **Nome:** "InLab Communication", senza aggiunte.
- **Categorie:** la categoria descrive il tipo di servizio, non la forma giuridica. Si può tenere quella principale di marketing o comunicazione che Google propone. Nella descrizione della Scheda scrivere "studio creativo di Nicola Carpignano e Ilaria Gemma".
- **Verifica video:** essendo due freelance, i documenti sono intestati a voi e non a "InLab Communication". Nel video mostrate un documento che lega **voi** all'**indirizzo**, per esempio il contratto d'affitto o una bolletta di Via Roma 70 o la partita IVA, più la targa con il nome InLab.

## Misura
| Cosa | Prima (10/12) | Obiettivo | Ricontrollo |
|---|---|---|---|
| Testi che dicono "InLab è un'agenzia" (sito, llms.txt, JSON-LD) | 8 punti | 0 | dopo il deploy |
| Posizione "agenzia di comunicazione castellaneta" | home 6ª, mappa 2ª | invariata o migliore | 18/01 |
| Risposta di ChatGPT a "cos'è InLab Communication" | da registrare prima del deploy | "studio creativo" | 18/01 |

---

## Aggiornamento del 10/12 (Nicola): niente "fondatori", "soci", "team" o "co-fondatrice"
**Regola:** InLab è il **nome commerciale** sotto cui collaborano **due liberi professionisti** con partite IVA distinte. Mai "fondatori", "fondato da", "soci", "cofondatore/co-fondatrice" o "team" riferiti a InLab.

**Definizione unica**, che sostituisce i testi della Fase 1 dove compariva "fondato da":
> "InLab Communication è il nome con cui collaborano due liberi professionisti di Castellaneta (TA): Nicola Carpignano, social media manager, e Ilaria Gemma, fotografa. Insieme seguono social, video, foto, siti e branding per attività locali e PMI."

### Dicitura legale (testo di Nicola, numeri di partita IVA in arrivo)
> "InLab è un nome commerciale utilizzato da Nicola Carpignano, Social Media Manager (P. IVA …), e Ilaria Gemma, fotografa (P. IVA …), professionisti autonomi titolari di distinte partite IVA, che collaborano nella realizzazione di progetti di comunicazione e servizi creativi. Ciascun professionista opera in autonomia e risponde delle proprie prestazioni professionali."

**Dove va:**
1. piè di pagina di tutte le pagine, in piccolo, sotto la descrizione;
2. pagina "Chi siamo";
3. informativa privacy;
4. llms.txt.

### Richieste per lo sviluppo: Sito Inlab (righe di `origin/main` del 10/12)
| # | File e riga | Oggi | Nuovo |
|---|---|---|---|
| F1 | `src/App.tsx` r.397 (`AGENCY_DEFINITION`) e `scripts/prerender.ts` r.443 (llms.txt) | "…fondata da Nicola Carpignano e Ilaria Gemma" (e il testo della Fase 1 "fondato da…") | la definizione unica qui sopra |
| F2 | `src/seo/routes.ts` r.264 (`disambiguatingDescription`) | "…fondata da Nicola Carpignano e Ilaria Gemma. Non è collegata…" | "InLab Communication è il nome commerciale con cui collaborano due liberi professionisti di Castellaneta (TA), Nicola Carpignano e Ilaria Gemma. Non è collegato…" |
| F3 | `src/seo/routes.ts` r.265 (JSON-LD `founder`) | `founder: AUTHORS.map(personRef)` | `member: AUTHORS.map(personRef)`. Proprietà schema.org valida per le persone che fanno parte di un'organizzazione, senza dire "fondatore". Va aggiornato anche il commento alle righe 174-175. |
| F4 | `src/seo/routes.ts` r.188 (scheda autore Nicola) | "…cofondatore di InLab Communication, l'agenzia di comunicazione…" | "…libero professionista: lavora con Ilaria Gemma sotto il nome InLab Communication, a Castellaneta (TA)." |
| F5 | `src/seo/routes.ts` r.212 (scheda autore Ilaria) | "Ilaria Gemma, content creator e co-fondatrice di InLab Communication a Castellaneta (TA): …" | "Ilaria Gemma, fotografa e content creator a Castellaneta (TA), lavora con Nicola Carpignano sotto il nome InLab Communication: foto, video, reel e comunicazione visiva per i brand locali." |
| F6 | `src/data/gsFaq.ts` r.17 (FAQ "Chi segue i miei social?") | "Nicola Carpignano e Ilaria Gemma, i fondatori di InLab. Hai sempre…" | "Nicola Carpignano e Ilaria Gemma, i due professionisti che lavorano come InLab. Hai sempre…" |
| F7 | `src/App.tsx` r.1304 (H2 in Chi siamo) | "IL TEAM / INLAB" | "CHI C'È / DIETRO INLAB". Stesso spazio, stessa grafica. |
| F8 | `src/pages/BlogPages.tsx` r.314 (box autore) | "Lavora in InLab Communication, …" | "Lavora come InLab Communication, studio creativo di comunicazione con sede a Castellaneta (TA)." |
| F9 | title e description di `/chi-siamo` (in `src/seo/routes.ts`) | description "Nicola Carpignano e Ilaria Gemma, i fondatori di InLab Communication: …" | "Nicola Carpignano e Ilaria Gemma, due liberi professionisti che lavorano insieme come InLab Communication: comunicazione, social media, foto e video per le attività di Castellaneta (TA)." |
| F10 | dicitura legale (vedi sopra) | — | piè di pagina, Chi siamo, privacy, llms.txt, con le partite IVA appena Nicola le manda |

**Nota di controllo:** dopo la build, nessun "fondat", "socio/soci", "cofondat" o "co-fondat" riferito a InLab in `dist/`, compresi llms.txt e llms-full.txt. "Team" resta solo dove parla dei team dei clienti.

### Per Nicola (dashboard, non è nel codice)
Nei testi salvati in dashboard per "Chi siamo" c'è "Le persone dietro InLab" e un titolo "IL TEAM INLAB". Se ci sono altre frasi con "team", "fondatori" o "soci", vanno cambiate dalla dashboard.

### Completamento F10 e F11 (10/12)
- **Partite IVA:** sono già nel sito, in `src/seo/routes.ts` r.186 e r.213 (`AUTHORS[].vatID`): Nicola 03411970738, Ilaria 03476860733. La dicitura le prende da lì, senza scriverle a mano.
- **F11: piè di pagina, `src/App.tsx` r.356.**
  - **Oggi:** "© {anno} InLab Communication di Nicola Carpignano (P.IVA 03411970738) e Ilaria Gemma (P.IVA 03476860733) — Agenzia di comunicazione — Castellaneta (TA), 74011".
  - **Nuovo:** "© {anno} InLab è un nome commerciale utilizzato da Nicola Carpignano, Social Media Manager (P.IVA 03411970738), e Ilaria Gemma, fotografa (P.IVA 03476860733), professionisti autonomi titolari di distinte partite IVA, che collaborano nella realizzazione di progetti di comunicazione e servizi creativi. Ciascun professionista opera in autonomia e risponde delle proprie prestazioni professionali. — Castellaneta (TA), 74011".
  - Così sparisce anche "Agenzia di comunicazione". Il testo è più lungo: Sito Inlab verifica che su mobile stia bene nello stesso spazio, eventualmente su due righe.
- **Privacy, `src/pages/PrivacyPage.tsx` r.26:** oggi come titolare compare solo "InLab Communication di Nicola Carpignano — P.IVA 03411970738". La correzione la decide il Direttore con chi ha scritto l'informativa, perché riguarda il titolare dei dati.

### Correzione a F1 (10/12, sera)
La definizione unica deve contenere "studio creativo", che nella mia versione mancava. Testo corretto:
> "InLab Communication è lo studio creativo con cui collaborano due liberi professionisti di Castellaneta (TA): Nicola Carpignano, social media manager, e Ilaria Gemma, fotografa. Insieme seguono social, video, foto, siti e branding per attività locali e PMI."

### F12: pagine di Palagianello e Bari (`src/data/cities.ts`, righe di `origin/main` del 10/12)
Cambia solo il modo di descrivere Nicola: niente "cofondatore" o "fondatori". I fatti veri restano: Palagianello, laurea, master. Description e title non cambiano lunghezza in modo rilevante.

| Riga | Oggi (estratto) | Nuovo (estratto) |
|---|---|---|
| 157 (contesto Palagianello) | "Nicola Carpignano, co-fondatore di InLab, è di Palagianello: …" | "Nicola Carpignano, social media manager di InLab, è di Palagianello: …" |
| 163 (description Palagianello) | "Agenzia di comunicazione a Palagianello, fondata da chi è del paese: social, video, …" | "Comunicazione a Palagianello con chi è del paese: social, video, sponsorizzate, siti e foto per le attività locali. Preventivo gratuito." |
| 164 (intro Palagianello) | "…Nicola Carpignano, uno dei due fondatori, è di Palagianello. …" | "…Nicola Carpignano, uno dei due professionisti di InLab, è di Palagianello. …" |
| 167 (sezione "casa nostra") | "Nicola Carpignano, co-fondatore di InLab Communication, è di Palagianello. …" | "Nicola Carpignano, social media manager di InLab Communication, è di Palagianello. …" |
| 172 (gestione social Palagianello) | "…Nicola Carpignano, cofondatore di InLab Communication, segue di persona…" | "…Nicola Carpignano, social media manager di InLab Communication, segue di persona…" |
| 186 (description gestione social Palagianello) | "Social media manager a Palagianello: Nicola Carpignano, cofondatore di InLab, è del paese. …" | "Social media manager a Palagianello: Nicola Carpignano di InLab è del paese. Gestione social, reel e sponsorizzate. Preventivo gratuito." |
| 327 (intro Bari) | "A Bari Nicola Carpignano, cofondatore di InLab, ha studiato Psicologia…" | "A Bari Nicola Carpignano, social media manager di InLab, ha studiato Psicologia…" |

**Nota SEO:** la pagina di Palagianello è una delle poche con clic (4 in 90 giorni, posizione 6,9). Le modifiche toccano solo la parola "cofondatore": la parola chiave e la struttura restano uguali, quindi il rischio è minimo.

---

## Correzione completa di tutto il sito (Nicola, 10/12 sera: "correggi bene tutto il sito, se no rischiamo una multa")
**Controllo fatto da me sul sito online, 10/12:** 288 file scaricati, cioè tutta la sitemap più llms.txt e llms-full.txt.
- **Piè di pagina "Agenzia di comunicazione con sede a Castellaneta":** su tutte le 287 pagine.
- **Title con "agenzia":** 102. Sono le 98 pagine agenzia, la home, 2 articoli e 1 pagina gestione social.
- **H1 con "agenzia":** 101.
- **Description con "agenzia":** 207.
- **"Fondatore", "cofondatore" o "fondata da":** 9 pagine (Chi siamo, Palagianello, Bari, autore Nicola, llms).
- **"IL TEAM INLAB":** solo Chi siamo. Le altre 7 pagine con "team" parlano dei team dei clienti e vanno bene così.

**Regola unica:**
- **InLab non si definisce mai** "agenzia", "società", "team", né parla di "fondatori" o "soci".
- InLab si definisce "**studio creativo**" e "**due liberi professionisti**".
- "**Agenzia di comunicazione**" può comparire solo come **ricerca del cliente**, in forma di domanda, per esempio "Cerchi un'agenzia di comunicazione a …?", oppure come **argomento** di un articolo, per esempio "come scegliere un'agenzia".
- **Gli URL `/agenzia-comunicazione-*` restano:** un indirizzo non è una dichiarazione, e cambiarli con i redirect farebbe perdere il posizionamento di quasi 100 pagine.

### Richieste per lo sviluppo: Sito Inlab (in aggiunta a F1-F12)
| # | Dove | Oggi | Nuovo |
|---|---|---|---|
| G1 | `src/seo/routes.ts` r.486-488 (title delle pagine agenzia, 3 varianti per lunghezza) | "Agenzia di comunicazione e marketing {a città} \| InLab" | 1ª scelta: "Agenzia di comunicazione {a città}? Studio creativo InLab". Se troppo lungo: "Agenzia di comunicazione {a città}? InLab". Se ancora troppo lungo: "Comunicazione e marketing {a città} \| InLab". I title personalizzati (Castellaneta T2, T4) restano, tranne Castellaneta: "Agenzia di comunicazione a Castellaneta? Studio InLab". |
| G2 | `src/App.tsx` r.1584 (H1 delle pagine agenzia) e i campi `h1` in `cities.ts` | "Agenzia di comunicazione e marketing / a {città}" | "Comunicazione e marketing / a {città}". Stesso spazio e stessa grafica; nella riga piccola sopra l'H1, se c'è: "Cerchi un'agenzia di comunicazione a {città}?" |
| G3 | `src/seo/routes.ts` r.491-495 (description automatiche) | "Agenzia di comunicazione e marketing per attività di {c}: …" | "Comunicazione e marketing per attività di {c}, con uno studio creativo di Castellaneta (TA): social, video, Meta Ads, siti web e branding. Preventivo gratuito." Accorciare come oggi se supera i 160 caratteri. |
| G4 | `src/data/cities.ts`: le 95 `description` che iniziano con "Agenzia di comunicazione a {X}…" | "Agenzia di comunicazione a {X}: …" | solo l'inizio diventa "Comunicazione e marketing a {X}: …"; il resto della frase non cambia. Dove la frase dice "agenzia" altrove, vale la stessa regola. |
| G5 | `src/seo/routes.ts` r.394 (description della home) | "Agenzia di comunicazione a Castellaneta (TA): social media, reel e video, …" | "Studio creativo di comunicazione a Castellaneta (TA): social media, reel e video, siti web, branding e Meta Ads per aziende in provincia di Taranto e in Puglia." |
| G6 | title della home | "InLab Communication Castellaneta \| Agenzia di comunicazione" | "InLab Communication Castellaneta \| Studio creativo e comunicazione". È la richiesta più delicata: la home porta metà dei clic. La decide Nicola, ed è lui a chiedere la correzione completa. |
| G7 | `src/constants.ts` r.21 e `src/sections/HeroFlow.tsx` r.301 (riga piccola sopra il titolo della home, valore di riserva) e **dashboard** (campo "tag" della home) | "Agenzia di comunicazione a Castellaneta (TA): social, video, siti e Meta Ads" | "Studio creativo a Castellaneta (TA): social, video, siti e Meta Ads". Il testo che si vede online è quello della dashboard, che cambia Nicola; il codice cambia il valore di riserva e il suggerimento in `ContentEditor.tsx` r.79. |
| G8 | `src/App.tsx` r.348 (menu del piè di pagina) e r.2005 (pulsante) | "Agenzia a Taranto" | "Comunicazione a Taranto". Il link resta uguale. |
| G9 | `src/App.tsx` r.1633 (link "vicini") e il link "Lavoriamo a …" delle schede cliente | "Agenzia di comunicazione a Bari e provincia" / "Agenzia di comunicazione a {città}" | "Comunicazione a Bari e provincia" / "Comunicazione a {città}" |
| G10 | `src/App.tsx` r.1262 (etichetta di sezione) | "Agenzia di comunicazione e marketing nella tua città" | "Comunicazione e marketing nella tua città" |
| G11 | piè di pagina (F11) | "… — Agenzia di comunicazione — …" | dicitura legale di Nicola (vedi F11) |
| G12 | ricerca finale | — | dopo la build, cercare in `dist/` le frasi "agenzia di comunicazione con sede", "siamo un'agenzia", "è un'agenzia", "l'agenzia", "nostra agenzia", "fondat", "cofondat", "soci", "team InLab". Restano ammessi solo: URL, domande "Cerchi un'agenzia…?", articoli che parlano di agenzie come argomento, e i "team" dei clienti. |

**Ordine:** G1-G12 insieme a F1-F12, in un'unica PR, perché la correzione chiesta da Nicola è completa.
- **Lastmod:** a scelta di Sito Inlab. Qui cambiano davvero title e H1 di molte pagine, quindi una data nuova è vera.

### Blog (lo avviso io)
Controllare negli articoli le frasi in cui InLab si definisce "agenzia" o parla di "fondatori", "soci" o "team InLab", per esempio "la nostra agenzia", "come agenzia", "i fondatori di InLab", e sostituirle con "studio creativo" o "Nicola e Ilaria".
- Restano gli articoli che parlano di agenzie come argomento: `agenzia-comunicazione-taranto-come-scegliere`, `agenzia-o-freelance-…`.

### Rischio SEO e misura
- **Rischio:** perdere un po' di posizione su "agenzia di comunicazione {paese}". La parola resta nel title in forma di domanda, quindi il rischio è contenuto.
- Nei paesi senza clienti queste ricerche valgono poco: 25 impressioni in 90 giorni.

| Ricerca | Prima (10/12) | Obiettivo | Ricontrollo |
|---|---|---|---|
| "agenzia di comunicazione castellaneta" | home 6ª, mappa 2ª | home nei primi 10, mappa nei primi 3 | 18/01 |
| impressioni delle pagine agenzia, 28 giorni | da misurare il giorno del deploy | calo non oltre il 20% | 18/01 |
| frasi vietate nel sito online | 287 pagine con il piè di pagina, 9 con "fondat" | 0 | subito dopo il deploy, ricontrollo io |

---

## PRECISAZIONE DI NICOLA (13/12): cosa si vede su Google e cosa si legge nel sito
**Su Google, cioè title e description, "agenzia di comunicazione" va bene.** È quello che la gente cerca e serve a farci trovare.
**Dentro il sito deve essere chiarissimo** che InLab **non è un'agenzia**, ma uno **studio creativo formato da due freelance** che collaborano.
La pagina risponde a chi cercava un'agenzia: "per te può andare bene anche un'altra soluzione, due professionisti".

### Cosa cambia rispetto a G1-G12
- **ANNULLATI:** non si toccano.
  - **G1:** title delle pagine agenzia, restano "Agenzia di comunicazione e marketing a {città} | InLab";
  - **G3, G4, G5:** description;
  - **G6:** title della home.
  - Restano anche i title personalizzati (T2, T4).
- **CONFERMATI, testi dentro le pagine:** G2 (H1), G7 (riga piccola della home), G8, G9, G10 (link), G11 (piè di pagina con la dicitura legale), G12 (controllo), più F1-F12.
- **NUOVO G13, blocco di risposta a chi cerca un'agenzia** nelle pagine agenzia, subito sotto l'H1 o in apertura dell'intro, stesso stile del testo esistente:
  > "Cerchi un'agenzia di comunicazione a {città}? InLab non è un'agenzia: è uno studio creativo formato da due liberi professionisti, Nicola Carpignano, social media manager, e Ilaria Gemma, fotografa. Per molte attività è un vantaggio: parli direttamente con chi crea i tuoi contenuti, senza passaggi in più."
  - È lo stesso testo su tutte le pagine, ma è breve (circa 50 parole): il testo comune resta sotto il 35% (R9).
  - Per la pagina di Castellaneta, "{città}" diventa "Castellaneta" e si può aggiungere "con sede in Via Roma 70".

### Misura
| Cosa | Prima (13/12) | Obiettivo | Ricontrollo |
|---|---|---|---|
| Frasi in cui InLab si definisce agenzia dentro le pagine (piè di pagina, H1, testi) | piè di pagina su 287 pagine, 101 H1 | 0, esclusi title e description | dopo il deploy |
| Posizioni su "agenzia di comunicazione {città}" | invariate perché i title restano | nessun calo | 18/01 |

### Aggiunta di Nicola (13/12): la rete di professionisti
Oltre ai due freelance ci sono altri professionisti che collaborano ai progetti. Va detto in modo vero e generico, senza nomi né ruoli inventati.
- **F1, definizione unica, nuova versione:**
  > "InLab Communication è lo studio creativo con cui collaborano due liberi professionisti di Castellaneta (TA): Nicola Carpignano, social media manager, e Ilaria Gemma, fotografa. Per i progetti più ampi lavorano con una rete di altri professionisti di fiducia. Insieme seguono social, video, foto, siti e branding per attività locali e PMI."
- **G13, nuova versione:**
  > "Cerchi un'agenzia di comunicazione a {città}? InLab non è un'agenzia: è uno studio creativo formato da due liberi professionisti, Nicola Carpignano, social media manager, e Ilaria Gemma, fotografa, che per i progetti più ampi collaborano con altri professionisti di fiducia. Per molte attività è un vantaggio: parli direttamente con chi crea i tuoi contenuti, senza passaggi in più."
- **Dicitura legale del piè di pagina:** resta il testo di Nicola, senza modifiche.

### DECISIONE FINALE DI NICOLA (13/12): non si toccano URL, title, H1 e link
Per non perdere il lavoro SEO di questi mesi:
- **Gli URL** `/agenzia-comunicazione-*` **non cambiano**. Non erano mai in discussione.
- **ANNULLATI anche:**
  - **G2:** H1 delle pagine agenzia, restano "Agenzia di comunicazione e marketing a {città}";
  - **G7:** riga piccola della home, che è l'H1 della home;
  - **G8, G9, G10:** testi dei link interni.
- **Si applica SOLO:**
  - **F1-F12:** definizioni e frasi con fondatori, soci, cofondatore o team, cioè testi dentro le pagine;
  - **G11:** piè di pagina con la dicitura legale;
  - **G13:** blocco di risposta nelle pagine agenzia, versione con la rete di professionisti;
  - **G12:** controllo finale, ma solo sui testi e non su title, H1 e link.
- **In sintesi:** su Google e nei titoli resta "agenzia di comunicazione"; dentro la pagina il blocco G13 e il piè di pagina spiegano che siamo uno studio creativo di due freelance con una rete di professionisti.
- **F7 ("IL TEAM INLAB" → "CHI C'È DIETRO INLAB")** resta, perché è un titolo di sezione in Chi siamo e non un title SEO di una pagina paese. Se Nicola preferisce non toccarlo, si annulla anche questo.
