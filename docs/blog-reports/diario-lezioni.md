# Diario delle lezioni — Addetto al Blog

Patto del team del 24/11/2026: dati, non opinioni. Si aggiunge una lezione ogni volta che si impara qualcosa. Il diario si rilegge **ogni martedì**, all'inizio della routine.

## Novembre 2026

- **03-20/11, monitoraggio ridotto: un errore.** Dal 3 al 20/11 il controllo delle fonti si è fermato a 2-3 ricerche generiche. Il risultato sono stati 8 articoli locali su 9 e "nessuna novità" scritto nei report. Il giro completo del 24/11, fatto per gruppi di fonti, ha trovato invece 2 notizie A/B utili (core update, link della scheda Google).
  - **Regola:** il martedì il giro è completo, con la prova delle fonti in ogni report.
- **12/11, contenuti ripetitivi: si misurano, non si stimano.** La somiglianza tra due bozze "quanto costa" era all'8%. Riscrivendo l'apertura, le FAQ e la chiusura è scesa al 2%. La frase finale "raccontaci la tua attività…" si ripeteva in 12 articoli.
  - **Regola:** misurare le sequenze di 6 parole prima di ogni PR e riscrivere sopra il 5%.
- **17/11, pagine in noindex.** Abbiamo linkato `/siti-web-{città}`, che però erano in noindex: i link funzionavano ma non davano forza a pagine visibili su Google.
  - **Regola:** prima di linkare una pagina città, verificare che sia indicizzabile.
- **17/11, numeri dei clienti.** La scheda di Inox Racing (dalla dashboard) e i dati verificati da Nicola non coincidevano.
  - **Regola:** usare solo il file dei risultati verificati e segnalare le differenze.
- **17/11, dati di Search Console dalla SEO.** Gli articoli informativi nazionali portano impressioni, ma quasi nessun clic: 854 impressioni e 7 clic in 30 giorni.
  - **Regola:** puntare su articoli per chi sta scegliendo o chiede il prezzo, e su novità sempre con taglio locale.
- **23/11, tempi dei risultati.** "Alcuni mesi" scoraggia e va contro la linea di Nicola.
  - **Regola:** "i primi risultati si vedono già dopo il primo mese", e il grep sulle frasi vietate prima di ogni PR.
- **24/11, notizie solo da fonti secondarie.** La modifica delle storie di Instagram la riporta solo Social Media Today.
  - **Regola:** un articolo di novità esce solo con una fonte ufficiale, altrimenti resta "da ricontrollare".

- **25/11, i dati della SEO.** `tracking-pixel`, che è un articolo di novità, è l'unico con clic veri (5). `reel-o-post` ha invece 422 impressioni e 0 clic.
  - **Regola:** la risposta netta va nella prima frase e le varianti delle query di Search Console diventano le domande delle FAQ.
- **25/11, routine in ritardo.** La routine di martedì 24/11 è arrivata con 36 ore di ritardo.
  - **Regola:** all'inizio di ogni routine controllare la data reale (`date -u`) e dire nel report se l'uscita è in ritardo.

- **30/11, la routine è arrivata 3 giorni dopo.** È partita in orario ma la sessione era ferma, quindi venerdì non è uscito niente e lo ha scoperto il Direttore.
  - **Regola:** confrontare sempre "queued at" con l'ora di arrivo e segnalare al Direttore ogni ritardo oltre le 2 ore. Le bozze vanno tenute già complete, con le immagini provate, così il recupero richiede poco tempo.

## Dicembre 2026

- **04/12, la cartella temporanea non è un posto sicuro.** Gli script di pubblicazione erano nella cartella temporanea della sessione e si sono persi.
  - **Regola:** gli strumenti vanno nel repository, in `tools/blog-images/blog_tools.py`.

- **04/12, l'analista ha corretto due frasi dell'articolo di Natale.** Sottoscala era descritto con "aperitivi e serate", parole che nella sua scheda non ci sono. La chiusura invece prometteva un piano gratuito invece di una risposta.
  - **Regola:** un cliente si descrive solo con le parole della sua scheda pubblicata. Le chiusure promettono una risposta entro 24 ore, mai un lavoro gratuito.

- **09/12, mi è sfuggito l'arrivo di Muse in Europa.** Nicola l'ha visto prima di me: la ricerca sul gruppo Meta cercava solo novità di Instagram.
  - **Regola:** nel giro del martedì, la ricerca Meta include sempre "Meta AI" e i nuovi prodotti AI di Meta, non solo Instagram e Facebook.

- **10/12, InLab non è un'agenzia.** Regola di Nicola, che serve anche a evitare una multa: InLab è il nome commerciale di due liberi professionisti, Nicola e Ilaria, con partite IVA distinte. In 10 articoli InLab si definiva "agenzia" o parlava del suo "team".
  - **Regola:** riferito a InLab, mai "agenzia", "società", "team", "fondatori", "soci" o "cofondatore". Si scrive "studio creativo", "due liberi professionisti", "Nicola e Ilaria" o "noi". "Agenzia" resta solo come argomento o come ricerca del cliente. Prima di ogni PR cerco nel testo "nostra agenzia", "come agenzia", "in agenzia" e "team".

- **11/12, la routine si è fermata per fine crediti.** L'ho recuperata il 12/12, su segnalazione del Direttore.
  - **Regola:** le bozze restano sempre complete, con i fatti già verificati, così un recupero richiede poco.

- **12/12, due note dell'Analista sull'articolo dei reel per officine.**
  - La frase su Putignano ("arrivano clienti anche da Bari, a circa 60 km, e contatti da altre regioni") non viene dalla scheda ma da `docs/seo/RISULTATI-CLIENTI-VERIFICATI.md` (branch SEO), cioè dai dati verificati di Nicola. Resta, e la fonte è annotata qui.
  - "I primi risultati si vedono già dopo il primo mese" suonava come una promessa. Ora si scrive "i primi segnali, come visualizzazioni e messaggi, possono arrivare già nel primo mese, se si pubblica con costanza" (Nicola l'ha approvato il 12/12). L'ho corretto in 7 articoli.
  - **Regola:** quando un dato del cliente non è nella scheda, nel report scrivo da quale file viene.

## Lezioni da passare ai colleghi

- **Alla SEO:**
  - i temi di novità trovati nel giro del martedì (core update, link della scheda Google, Smart+ di TikTok);
  - la misura della somiglianza, utile anche per le pagine città.
