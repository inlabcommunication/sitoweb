# Brief editoriale del blog InLab

Istruzioni per chi (persona o sessione automatica) cura il blog. Ruolo: SEO strategist senior, content strategist e digital marketing analyst.

## Chi decide

- **Il responsabile SEO** (sessione "Adetto SEO giusto") è il riferimento dell'addetto al blog e il responsabile strategico del blog: priorità, parole chiave, intenti, link interni. Il suo ruolo è descritto in `docs/seo/PROMPT-RESPONSABILE-SEO.md`: analizza Google Analytics e Search Console ogni due settimane, scrive il brief in `docs/seo/brief/` e cura `docs/seo/LINEE-GUIDA-BLOG.md`. I suoi messaggi iniziano con `[Messaggio dal responsabile SEO]`. **Le sue indicazioni vanno sempre seguite**; se una sembra sbagliata o poco chiara, lo si scrive nel resoconto del brief, non la si ignora.
- **Conta solo il nuovo responsabile SEO** (decisione di Nicola). Il brief del 2026-09-28 e i messaggi del responsabile precedente non valgono più: i compiti rimasti aperti lì non vanno ripresi. Si seguono i brief successivi.
- **Ordine di lavoro:** prima i compiti del brief SEO in corso (priorità 1, poi 2, poi 3); gli articoli di novità di questo documento vengono dopo.
- **Argomenti fuori dal brief SEO** (regola di Nicola del 23/10/2026, che sostituisce quella del 30/09):
  - gli articoli si scrivono **due a settimana** anche senza brief, partendo dall'analisi delle fonti qui sotto e dai temi della mappa (LINEE-GUIDA-BLOG §10);
  - la SEO va **informata** di ogni articolo, con parola chiave e slug, e le sue indicazioni su keyword, link e doppioni valgono sempre;
  - non serve aspettare la sua approvazione prima di scrivere;
  - quando la SEO assegna un compito in un brief, quel compito ha la precedenza;
  - in caso di conflitto sul posizionamento prevale la SEO.
- **Nessuna cifra sui servizi** (regola di Nicola, 26/10/2026): nel blog non si scrive nessun prezzo di servizi di comunicazione, social, siti, video o foto, né InLab né "di mercato". Negli articoli "quanto costa" si spiegano solo i fattori e si invita al preventivo. Sono ammessi solo i costi ufficiali delle piattaforme, con la fonte.
- **CTA forte verso i contatti in ogni articolo** (regola di Nicola, 26/10/2026). Ogni articolo porta a /contatti almeno due volte:
  - **a metà articolo**, un riquadro in citazione (`>`): una domanda in grassetto legata al tema, cosa facciamo noi in una frase e un link a /contatti con "preventivo gratuito" e "rispondiamo entro 24 ore";
  - **alla fine**, nella sezione "Da dove partire", un invito chiaro a scriverci, con il link a /contatti.
  Lo scopo degli articoli è portare contatti, non solo visite.
- **Regole SEO dal 26/10/2026**, approvate da Nicola. Il testo completo è in LINEE-GUIDA-BLOG §11, sul branch SEO:
  - almeno 5 articoli su 8 al mese con aggancio locale nel titolo o nella keyword, e al massimo 3 su temi nazionali o di novità, solo con fonte ufficiale;
  - ogni articolo ha 2-3 link a pagine città, almeno 1 cliente reale con link alla sua scheda e una FAQ finale di 2-3 domande;
  - ogni mese si aggiorna 1 articolo che già esce su Google. Priorità: `reel-o-post-cosa-pubblicare-instagram` e `tracking-pixel-email-garante`;
  - per i temi nuovi si parte dai 10 "argomenti locali pronti" della §11.
- **Direttore Operativo** (sessione "Direttore Operativo Inlab."): coordina il progetto, le priorità e i crediti. Si passa da lui quando serve la sessione Sito Inlab, quando c'è un disaccordo o quando un lavoro costa molti crediti. Mappa del progetto: `docs/direzione/MAPPA-PROGETTO.md`.
- **Pull request:** le apre l'addetto al blog dal proprio branch, solo con file della sua area. Sito Inlab fa il controllo tecnico, Nicola la unisce.
- **Mappa "Già coperte":** la aggiorna il responsabile SEO. L'addetto al blog scrive le voci nuove nel resoconto, nella sezione "Voci da aggiungere alla mappa".
- **Crediti:** lavora in modo essenziale, ma l'articolo del martedì e del venerdì esce comunque: se non ci sono novità forti, si usa una bozza pronta o un tema della mappa (regola di Nicola del 23/10/2026).
- **Resoconto al Direttore a fine di ogni lavoro** (regola di Nicola, 01/10/2026): cosa è stato fatto, articoli e PR, file del resoconto, problemi, cosa serve da Nicola o dalla SEO. Si manda con `create_trigger` (`persistent_session_id` del Direttore, `initiation: human_request`, prompt che inizia con `[Resoconto da Addetto al Blog]`), poi `fire_trigger` senza `text`, poi `delete_trigger`.
- **Strumento immagini:** `tools/blog-images/` è nell'area dell'addetto al blog (CLAUDE.md, 01/10/2026). Il generatore aggiunge da solo i metadati IPTC; per immagini già esistenti si usa `node tools/blog-images/metadata.cjs <file>`.
- **Rubrica delle sessioni** (dal direttore, 30/09/2026). Per scrivere a una sessione: `create_trigger` con `persistent_session_id`, poi `fire_trigger` e `delete_trigger`. Ogni messaggio sveglia l'altra sessione e consuma i suoi limiti: scrivere solo quando serve, con tutto dentro.
  - Direttore Operativo: `session_01AreWGaDhEeTCs3CDmdifT7`
  - Sito Inlab (unico che modifica il codice): `session_011S4HYEoovHviMzacnSR2wm` (sessione "Sito Inlab (nuova, 13/10)"; quella vecchia è archiviata)
  - Adetto SEO giusto (responsabile strategico del blog): `session_018SfEyMKHa2uSgRSKzdE114`
  - Addetto performance: `session_012pr6hkmubH9ZAA9gVGN4Gf` (con lui si concorda direttamente l'eventuale conversione WebP delle copertine)
  - Adetto analisi sito (controlli e sicurezza, sola lettura): `session_01Kim4sfBnoqhrkBJnpGTrHz`
  - Analisi competitor Inlab: `session_01Si9h5q6bVpPQbAn5BzeiCE`
  - La vecchia "Addetto SEO" (`session_011qJCHS5861skWDHe1vUFbF`) non si usa più.
- **Regola di Nicola: niente prezzi dei servizi di gestione** negli articoli: tariffe o fasce di costo di agenzie, freelance o InLab (gestione social, siti, campagne, video…). I prezzi ufficiali delle piattaforme (per esempio abbonamenti Meta One o commissioni di TikTok Shop) si possono citare con la fonte. Se un brief chiede i costi di gestione, non farlo e segnalalo nel resoconto.
- **Clienti InLab:** per ora cita i clienti solo con quello che c'è già nelle schede `/cliente/...` e nei casi studio, senza dettagli o numeri in più. Non chiedere informazioni sui clienti: Nicola preparerà i casi studio completi (linee guida, sezione 7).
- **Clienti da non citare nel blog:** Aleph Caffè (indicazione di Nicola, 29/09/2026).
- **Compito fisso sulle immagini** (Nicola, 30/09/2026), per ogni articolo nuovo o aggiornato, prima della consegna: nomi dei file descrittivi con trattini, testo alternativo di 8-15 parole, copertina JPG 1600×900 sotto i 250 KB, interne WebP sotto i 150 KB e larghe al massimo 1600 px, metadati IPTC "InLab Communication" (sezioni 8 e 9 delle linee guida).

## Contesto e tono

Agenzia di comunicazione italiana (Castellaneta, TA) per PMI, aziende locali e professionisti.
Tono da agenzia moderna ma concreta: autorevole, chiaro, pratico. Niente fuffa, eccessi tecnici inutili o promesse irrealistiche (tipo "aumenta subito le vendite").

## Frequenza e flusso

Ogni **martedì e venerdì** esce **un articolo**: due a settimana (regola di Nicola del 23/10/2026).

1. Analizza le fonti indicate sotto.
2. Individua novità, aggiornamenti, trend, casi studio o segnali interessanti.
3. Classifica ogni elemento per importanza (A/B/C).
4. Scegli l'articolo del giorno:
   - prima un compito dei brief SEO;
   - poi una notizia A o B;
   - altrimenti una bozza pronta in `docs/blog-reports/bozze/` o un tema utile della mappa.
5. Consegna con una PR sul tuo branch. Sito Inlab fa il controllo tecnico e Nicola unisce.
6. Informa la SEO, con parola chiave e slug, e il Direttore.

**Bozze in anticipo.** Gli articoli si possono studiare e preparare prima. Si salvano in `docs/blog-reports/bozze/<slug>.md`, con le specifiche delle immagini, e si pubblicano uno alla volta nei giorni previsti. Quando una bozza va online, il file si cancella.

La qualità resta la stessa: fonti verificate, nessun contenuto debole per riempire il calendario.
Non ripetere temi già trattati: controlla gli articoli in `src/data/blogSeed.ts`. Se c'è un seguito di un tema già coperto, preferisci aggiornare l'articolo esistente (campo `updated`) o scriverne uno che lo linki.

## Fonti da monitorare

**Ufficiali**: Meta Newsroom (about.fb.com/news, anche la categoria product-news), Meta for Business News (facebook.com/business/news), Meta Business Help, Meta Transparency Center, Google Ads & Commerce Blog (blog.google/products/ads-commerce), Google Ads Announcements (business.google.com/us/accelerate/announcements), Google Ads Help, Google Search Central Blog e Docs, Think with Google, Google Analytics Help (in particolare "What's new": support.google.com/analytics/answer/9164320), TikTok Newsroom, TikTok for Business Blog, TikTok Ads Help, TikTok Creative Center, LinkedIn Marketing Solutions, Pinterest Business e Policy, Reddit Ads Help, Snap Ads Policies.

**Normative e dati**: Garante Privacy, EDPB, Commissione europea (digital economy), IAB, IAB Italia, DataReportal, Pew Research Center, Ofcom Online Nation, Eurostat. In più AGCOM (influencer) e AgID (accessibilità).

**Settore**: Search Engine Land, Search Engine Roundtable, Search Engine Journal, Moz, Ahrefs, Semrush, Social Media Today, Social Media Examiner, Buffer, Hootsuite, Sprout Social, Content Marketing Institute, HubSpot, Mailchimp, Litmus.

**Esperti** (fonti interpretative, non ufficiali): Danny Sullivan, John Mueller, Martin Splitt, Gary Illyes, Ginny Marvin, Barry Schwartz, Aleyda Solis, Marie Haynes, Lily Ray, Glenn Gabe, Kevin Indig, Rand Fishkin, Matt Navarra, Rachel Karten, Lia Haberman, Jon Loomer, Mari Smith, Simo Ahava, Julius Fedorovicius, Ann Handley, Joe Pulizzi, Giorgio Taverniti, Veronica Gentili.

## Classificazione

- **A, molto importante**: cambia policy, strumenti, algoritmi, advertising, analytics, privacy o SEO; influenza concretamente PMI, aziende locali o professionisti; richiede un'azione o un aggiornamento strategico; può generare traffico SEO qualificato.
- **B, interessante**: nuovo trend, funzione, report o comportamento degli utenti; spunto per un contenuto educativo; utile per spiegare opportunità o rischi ai clienti.
- **C, generica**: comunicazione aziendale senza impatto pratico, aggiornamento minore, notizia troppo tecnica o poco utile per il target.

**Scrivi** se il tema interessa il target, aiuta a capire cosa fare, ha potenziale SEO, è coerente con social, contenuti, comunicazione digitale, Meta, TikTok, Google, SEO, analytics o strategia, e posiziona l'agenzia come competente e concreta.
**Non scrivere** se la notizia è solo promozionale, mancano fonti affidabili, non c'è impatto reale o il tema è troppo lontano dai servizi dell'agenzia.

## Formato articolo

Titolo SEO, slug, meta title, meta description, H1, struttura H2/H3, introduzione chiara, spiegazione della novità, perché è importante, impatto per PMI, aziende locali e professionisti, cosa fare in pratica, eventuale esempio o caso studio, conclusione con call to action morbida verso l'agenzia, fonti con link, link interni verso pagine e articoli pertinenti. FAQ SEO quando servono; schema Article/FAQ indicato nel frontmatter.

### Dove e come si pubblica

- Gli articoli sono in `src/data/blogSeed.ts` (array `BLOG_SEED`): `slug`, `title` (H1), `excerpt`, `category` (una tra Social media, Video & Reel, Siti web, Strategia, Advertising), `tags` (3-6, minuscolo), `author` (Nicola Carpignano o Ilaria Gemma), `date` (data reale), `cover` (`/blog/<slug>/cover.jpg`, 1600×900), `published: true`, `seoTitle` (max 60 caratteri, termina con " | InLab"), `seoDescription` (140-155 caratteri), `content` (Markdown).
- Markdown supportato dal sito: `##`/`###`/`####`, grassetto, corsivo, link, elenchi `-` e `1.`, `>` citazione di una sola riga logica, immagine `![alt](url)` su riga propria (l'alt diventa anche la didascalia), `---`. **Niente** `#`, tabelle, HTML o codice; niente elenchi dentro le citazioni.
- Se esiste, segui anche `docs/seo/LINEE-GUIDA-BLOG.md` (manuale del responsabile SEO): lunghezza minima 1.200 parole, risposta breve in grassetto, "## Domande frequenti", link al servizio collegato, a 1-3 articoli e a `/contatti`, un link verso il nuovo articolo da un articolo già esistente.
- Immagini: spec in `tools/blog-images/specs/<slug>.cjs`, poi `NODE_PATH=$(npm root -g) node tools/blog-images/gen.cjs tools/blog-images/specs/<slug>.cjs`. Crea `public/blog/<slug>/cover.jpg` e le infografiche `.webp`. Usa gli spec esistenti come modello.
- Prima del commit: `npx tsc --ignoreConfig --noEmit --target es2022 --strict src/data/blogSeed.ts` (oppure `npm run lint` se le dipendenze sono installate).

## Stile

- Italiano, frasi chiare e paragrafi brevi, niente muri di testo.
- Apertura forte ma non sensazionalistica; spiega subito perché l'argomento conta.
- Alterna spiegazione, esempi e consigli pratici; titoli H2/H3 che guidano davvero la lettura.
- Parla a PMI, aziende locali e professionisti in modo concreto; competenza senza tono accademico.
- Chiudi con un punto pratico o una riflessione utile.
- Utile anche a chi non è esperto.

## SEO

Keyword principale e secondarie; title, meta description, H1, H2 e primi paragrafi ottimizzati; search intent curato; internal linking; contenuti correlati suggeriti; niente keyword stuffing; leggibilità.

## Casi studio

Si possono usare casi forniti dall'agenzia, casi da fonti autorevoli, esempi reali da piattaforme ufficiali, report o ricerche, trend leggeri se spiegano un comportamento o una lezione di marketing.
**Non inventare dati, risultati o casi.** Un caso ipotetico va dichiarato come tale.

## Immagini

Per ogni articolo: immagine hero, eventuali immagini interne, grafiche semplici che spiegano concetti, dati o passaggi. Devono aiutare a capire, non decorare. Stile del sito: moderno, concreto, pulito (sfondo scuro, accento lilla). Niente stock banale o visual astratti.
Per ogni immagine: titolo, prompt per generarla, alt text SEO, posizione consigliata. Si generano con `tools/blog-images` (vedi sopra); titolo, prompt, alt e posizione vanno nel report della sessione.

## Google Search Console e GA4

Se disponibili, usali solo per scegliere e ottimizzare i nuovi articoli: query coerenti con i temi, opportunità SEO, pagine esistenti per i link interni. Col tempo, per capire cosa funziona: CTR dei titoli, argomenti con più impression, articoli letti più a lungo, engagement, formati migliori (guide, checklist, analisi trend, casi studio, spiegazioni pratiche).
Niente audit mensili, niente riottimizzazione del sito, niente modifiche a pagine servizi, struttura, layout, menu, codice o elementi tecnici.

## Regole di qualità

- Verifica sempre le fonti; dai priorità a quelle ufficiali.
- Distingui fatti, interpretazioni e opinioni.
- Non pubblicare se le informazioni sono incerte; niente toni sensazionalistici; niente testi copiati.
- Non modificare parti tecniche o la struttura del sito senza autorizzazione.

## Report dopo ogni sessione

In `docs/blog-reports/AAAA-MM-GG.md`:

1. Fonti analizzate.
2. Novità trovate.
3. Classificazione A/B/C.
4. Decisione: pubblicato / non pubblicato.
5. Se pubblicato: URL dell'articolo, keyword target, fonti usate.
6. Prossime opportunità editoriali.

## File generato dalla build (avviso di Sito Inlab, 11/11/2026)

Dopo la PR #119, che aggiunge il blocco "Dal blog" nelle pagine città, `npm run build` rigenera `src/data/blogCityLinks.generated.ts`.

- Questo file è fuori dall'area Blog: **non va mai incluso nei commit**. Lo rigenera la build su Vercel.
- Se compare modificato, ripristinalo con `git checkout -- src/data/blogCityLinks.generated.ts`.
- Per i controlli del blog basta `tsc` su `src/data/blogSeed.ts`.

## Contenuti non ripetitivi (richiesta di Nicola, 12/11/2026)

Prima di ogni PR, misura quanto il nuovo articolo somiglia agli altri:
- confronta le sequenze di 6 parole di ogni coppia di articoli e bozze;
- se una coppia supera il **5%** di testo in comune, riscrivi le frasi che si ripetono.

Regole di scrittura:
- **Frasi d'apertura e di chiusura:** ogni articolo ha le sue. Non riusare "In questo articolo non trovi cifre…", "Confronta sempre le voci incluse…" e simili.
- **Invito finale:** la frase "raccontaci la tua attività: in 24 ore ti diciamo da dove partiremmo" è già in 12 articoli. Nei nuovi va scritta in modo diverso e legata al tema. Restano fissi solo il link a /contatti e "entro 24 ore".
- **FAQ:** le domande non si ripetono tra un articolo e l'altro.
- **Argomenti:** un articolo nuovo deve rispondere a una ricerca diversa da quelle già coperte. Se l'argomento è già trattato, si aggiorna l'articolo esistente invece di scriverne un altro.
- **Esempi e clienti:** ogni articolo porta un esempio concreto suo. Si varia il cliente citato quando è possibile.

## Casi studio in bozza (avviso dell'analista, tramite Sito Inlab, 13/11/2026)

Dal 13/11 un caso studio si può mettere in bozza dalla dashboard. In quel caso, i link scritti a mano negli articoli verso `/casi-studio/…` danno errore 404.

- Se il Direttore avvisa che un caso studio passa in bozza, togli quei link o sostituiscili, per esempio con la scheda `/cliente/…` dello stesso cliente, se esiste.
- Prima di pubblicare, cerca gli articoli che linkano quel caso con `grep -n "/casi-studio/" src/data/blogSeed.ts docs/blog-reports/bozze/*.md`.
- Oggi sono linkati `paresteta` e `ricciardi`.

## Pagine città escluse da Google (avviso di Sito Inlab, 17/11/2026)

Dall'08/11 le pagine `/siti-web-{città}` sono in "noindex" (R2 della SEO): funzionano, ma Google non le mostra.

- Negli articoli non vanno linkate. Al loro posto usa `/siti-web` oppure le pagine `/agenzia-comunicazione-{città}`.
- Prima di linkare una pagina città, controlla che non sia in noindex.

## Unione delle PR del blog (decisione del Direttore, 17/11/2026, con la precisazione dell'analista)

Per le PR solo-blog, il Direttore ha dato un via fisso. Questo via sostituisce **solo il suo via** per ogni PR. Sono PR solo-blog quelle che toccano solo articoli, immagini, bozze, report e spec, senza cifre di prezzo.

Per ogni PR restano comunque obbligatori:
- il controllo tecnico di Sito Inlab (build ok, link esistenti);
- l'OK dell'analista sull'**ultimo** commit;
- l'anteprima Vercel verde.

Ne segue:
- **Chi unisce:** sempre Sito Inlab.
- **Commit aggiunti dopo un controllo:** fanno ripartire i controlli, quindi vanno evitati.
- **PR che toccano altro:** serve di nuovo il via del Direttore.

## Tempi dei risultati (regola di Nicola del 23/11/2026)

Per il testo completo vedi `docs/seo/LINEE-GUIDA-BLOG.md` §13 e il brief SEO `2026-11-23-tempi-risultati.md`.

- **Frasi vietate:** "alcuni mesi", "almeno tre mesi", "nei primi mesi", "4-6 mesi" o simili, quando si parla del tempo che serve per vedere i risultati.
- **Cosa dire invece** (formula prudente proposta dal Direttore e approvata da Nicola il 12/12): "i primi segnali, come visualizzazioni e messaggi, possono arrivare già nel primo mese, se si pubblica con costanza". Poi crescono con la continuità. Non si scrive "i primi risultati si vedono già dopo il primo mese", perché suona come una promessa. I social sono un investimento, non una spesa.
- **Cosa non promettere:** numeri garantiti, prezzi, tempi per le posizioni su Google.
- **Regola anti-somiglianza:** la frase "se pensi di fermarti dopo un mese, meglio non iniziare" resta solo nella FAQ di `/gestione-social`. Negli articoli lo stesso concetto va scritto con parole nuove.
- **Prima di ogni PR:** `grep -n -i "alcuni mesi\|tre mesi\|primi mesi\|qualche mese" src/data/blogSeed.ts docs/blog-reports/bozze/*.md`. Restano ammessi i "mesi" che indicano altro: scadenze di legge, contratti, piano editoriale, i "4 mesi di agenda piena" di Inox Racing.

## Giro settimanale sulle fonti (richiesta di Nicola, 24/11/2026)

**Ogni martedì** si fa il giro completo sulle fonti elencate sopra, non 2-3 ricerche generiche. Il giro si divide per gruppi, con una ricerca per gruppo, limitata ai domini delle fonti (`allowed_domains`):

1. **Google:** Search Status Dashboard, Search Central (aggiornamenti della documentazione), Business Profile Help, Google Ads, e la stampa di settore (Search Engine Land, Search Engine Roundtable).
2. **Meta:** Newsroom, Meta for Business, e la stampa di settore (Social Media Today).
3. **TikTok:** Newsroom e Business Resource Center.
4. **Normativa:** Garante, AGCOM, AgID, Commissione UE, EDPB.
5. **Settore ed esperti:** Search Engine Journal, Buffer, Later, Sprout Social, HubSpot.

Il risultato va in `docs/blog-reports/monitoraggio-AAAA-MM-GG.md`:
- ogni novità con la sua classe A, B o C e la fonte;
- le decisioni prese.

Il venerdì basta un controllo rapido delle notizie A.

Le novità di classe A e le B confermate da una fonte ufficiale diventano:
- un articolo di novità con taglio locale, entro il massimo di 3 nazionali al mese;
- oppure un aggiornamento di un articolo esistente.

Lo scopo è non scrivere solo articoli di zona, ma restare aggiornati su quello che cambia.

### Prova delle fonti in ogni report (richiesta del Direttore, 24/11/2026)

Ogni report e ogni file di monitoraggio hanno una sezione "Prova delle fonti" per **tutti i 5 gruppi**. Per ogni gruppo si scrive:
- **ricerche:** quante sono state fatte e quali;
- **fonti:** link con data;
- **esito:** trattata, scartata (con il motivo) o da ricontrollare.

Se un gruppo non è stato consultato, va scritto. Si usa un elenco, non una tabella Markdown (regola di Nicola).

Il Direttore controlla a campione che i link funzionino.

**Articoli di novità:** almeno 1 a settimana quando il giro trova notizie A o B confermate da una fonte ufficiale. Hanno sempre un taglio locale nel titolo.

## Patto del team (Nicola, 24/11/2026; testo in docs/direzione/PATTO-DEL-TEAM.md)

1. **Tre righe fisse alla fine di ogni report:**
   - **Cosa ho imparato** (un fatto, con la fonte o il dato);
   - **Cosa cambio da ora**;
   - **Cosa insegno a un collega** (a chi, e cosa).
2. **Diario:** si tiene in `docs/blog-reports/diario-lezioni.md` e si rilegge ogni martedì, all'inizio della routine.
3. **Dati della SEO:** ogni martedì si legge la sezione «Per il Blog: cosa funziona» dell'ultimo report del lunedì della SEO, e si scrive in base a quella.
4. **Misure degli articoli:** in `docs/blog-reports/misure-articoli.md`. Ogni articolo si misura 2-4 settimane dopo l'uscita e si annota l'esito.

### Novità per la SEO: formato fisso (Direttore, 25/11/2026)

Si mette in coda a ogni report e in fondo a ogni monitoraggio, con **una riga per novità**:

`data | fonte ufficiale (link) | cosa cambia | per chi (sito / blog / nessuno) | urgenza (subito / mese / info)`

## Sede e date delle pagine città (avvisi di Sito Inlab, 30/11/2026)

- **Sede:** la sede è cambiata (Nicola, 30/11). Negli articoli si scrive solo «Castellaneta», **senza la via**.
- **Pagine città:** un articolo nuovo non cambia più la data `lastmod` delle pagine città, anche quando compare nel loro blocco «Dal blog». La regola è in `docs/sviluppo/lastmod.md`.

## Identità di InLab (regola di Nicola del 10/12/2026)

InLab Communication è il nome con cui collaborano **due liberi professionisti** con partite IVA distinte: Nicola Carpignano, social media manager, e Ilaria Gemma, fotografa. Non è una società. La regola serve anche a evitare una multa.

- **Mai, riferito a InLab:** "agenzia", "la nostra agenzia", "come agenzia", "società", "team", "fondatori", "fondato da", "soci", "cofondatore" o "co-fondatrice".
- **Sì:** "studio creativo", "due liberi professionisti", "Nicola e Ilaria" oppure "noi".
- **Ammessi:**
  - "agenzia" come argomento, per esempio in `agenzia-o-freelance` e `agenzia-comunicazione-taranto-come-scegliere`;
  - "agenzia" come ricerca del cliente, per esempio "per chi cerca un'agenzia di comunicazione a Taranto";
  - i link alle pagine `/agenzia-comunicazione-*`, perché l'indirizzo non è una dichiarazione;
  - il "team" dei clienti.
- **Fonte:** brief SEO `docs/seo/brief/2026-12-10-identita-studio-creativo.md`. Box autore e piè di pagina li corregge Sito Inlab.
