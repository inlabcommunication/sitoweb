# Diario del Direttore: cosa ho imparato

## 24/11/2026 — Il Blog faceva monitoraggio ridotto e non l'ho visto
- **Cosa è successo:** per settimane il Blog ha fatto 2–3 ricerche generiche invece del giro sulle fonti; a novembre 8 articoli di zona su 9. Io controllavo scadenze e PR.
- **Lezione:** i report che dicono «nessuna novità» sono un segnale da verificare, non un esito. Il controllo del Direttore è sulla **sostanza**: quante ricerche, su quali gruppi, con quali link.
- **Regola:** ogni report con prova delle fonti; a campione ogni settimana confronto report ↔ lavoro reale.

## 24/11/2026 — Misurare prima di decidere
- Nicola: le migliorie si fanno su ciò che si vede nei dati (Search Console, Analytics), non su ciò che si pensa.
- **Regola:** ogni richiesta ha una misura «prima» e un obiettivo «dopo»; rimisura a 2–4 settimane e scrivo l'esito.

## 24/11/2026 — Verificare l'approvato prima di dire sì
- La PR #137 era approvata dall'analista con ancora regole desktop che Nicola non voleva. L'ho colto leggendo il diff descritto, non fidandomi del «OK».
- **Regola:** prima di dare il via, confronto l'OK con l'ultima richiesta di Nicola (cosa deve restare invariato).

## 24/11/2026 — Leggere senza toccare
- Ho provato un comando che avrebbe sovrascritto i file locali. Per leggere il codice uso solo `git show`/`git grep`.

## 24/11/2026 — Lezioni dell'Analista (registrate dal Direttore)
1. **OK incompleto sulla #137.** L'analista aveva verificato la tecnica ma non il diff contro la richiesta («solo da telefono», poi «desktop identico»). Nuovo controllo: prima di ogni OK, una riga «richiesta di Nicola → cosa deve cambiare / cosa NON deve cambiare», poi il diff contro quella riga; per le richieste «solo telefono»: nessuna regola fuori da @media e misura desktop prima/dopo identica.
2. **Scritture anonime: il NUMERO, non solo lo schema.** Il rischio P1 (quota Spark) non era stato colto nei controlli di routine dal 01/10: si verificavano i campi, non quante volte al giorno uno script può scrivere. Nuovo controllo: per ogni percorso anonimo (regole Firestore e /api) «quante volte al giorno? cosa succede alla quota?»; senza limite globale = almeno MEDIO. Un revisore indipendente trova ciò che chi ha fatto i controlli non vede più: da usare negli audit settimanali.
3. **Configurazioni esterne al codice** mai controllate (main non protetto). Controllo settimanale: protezione di main, collaboratori, workflow, SPF/DMARC/CAA, preset Cloudinary firmato, piano e quota Firebase.
4. **Falsi allarmi:** una regex dei telefoni ha preso gli ID Cloudinary negli URL. Verificare il contesto prima di segnalare dati personali.
5. **GA4 raggruppa gli invii:** controllare dataLayer E richieste di rete dopo l'attesa dell'invio.
- Lezione per tutti (insegnata a Sito Inlab): ogni scrittura anonima deve avere un limite globale, non solo per IP (l'IPv6 dà indirizzi infiniti).
- Per me (Direttore): quando un agente ammette un errore con questa chiarezza, la lezione diventa subito un controllo. Prima di dare il via a una PR confronto l'OK dell'analista con l'ultima richiesta di Nicola (già nella regola del 24/11).

## 24/11/2026 — Una regressione di velocità è rimasta 16 giorni senza essere vista
- Paresteta da 94 a 71 (8/11 → 24/11) dopo l'aggiunta di un'immagine non passata da Cloudinary. Scoperta solo alla misura successiva.
- **Regola:** controllo di regressione a ogni misura (calo ≥5 punti, LCP +1 s, peso +50%) con il commit sospetto; ogni nuovo tipo di contenuto caricato dalla dashboard (immagini nelle testate) deve passare da Cloudinary nel codice, non dipendere da chi carica.
- Aggiornamento (Performance, 24/11): il calo di Paresteta non è stato causato da un commit ma da un'immagine caricata dalla dashboard (git blame invariato dal 02/10): i cali dovuti ai contenuti non lasciano traccia in git e si vedono solo misurando il sito online. Quindi: misura settimanale + controllo che le immagini Cloudinary abbiano f_auto/w_.

## 24/11/2026 — Messaggio duplicato a Sito Inlab
- Ho fatto un `fire_trigger` manuale su un messaggio già programmato a un orario: Sito Inlab l'ha ricevuto due volte. **Regola:** per un messaggio una-tantum o lo programmo (e non lo sparo) o lo sparo subito (e lo programmo lontano nel tempo per non averlo due volte): non entrambe le cose.

## 25/11/2026 — Verificare la regola completa prima di segnalare «fuori area»
- Ho presentato `tools/blog-images/` come fuori dall'area del Blog: nel CLAUDE.md l'area comprende anche lo strumento delle immagini. **Regola:** prima di segnalare una violazione di area, rileggere la riga intera del CLAUDE.md, non l'elenco abbreviato nel mio riepilogo.

## 29/11/2026 — Le regole Firestore pubblicate a metà e un compito delegato rimasto fermo
- **Cosa è successo:** le regole delle statistiche (P1a) sono state pubblicate in console senza che Sito Inlab e analista fossero pronti a verificare, e (probabilmente) incollando solo il blocco analytics_events invece del file intero: letture pubbliche chiuse, deploy fallirebbero, dashboard non leggeva. Scoperto dal controllo di routine dell'analista, non da me.
- **Regola per le azioni sulla console di Nicola:** (1) sempre il file INTERO; (2) controllo prima di Pubblica (inizio e fine del testo, copia di ripristino in un file); (3) verifica dal vivo dell'analista subito dopo; (4) chiedere a Nicola di scrivere «pubblicato» e fare una verifica entro pochi minuti (il passo non è concluso finché l'analista non conferma). Mai lasciare un passo critico a metà: lo registro come «in attesa di verifica» e lo ricontrollo nelle 24 ore.
- **Compiti delegati: avevo capito male lo stato.** Avevo scritto a Nicola che Pala Padel (opzione B) non era partita, basandomi su un primo messaggio di Sito Inlab; poco dopo Sito Inlab ha corretto: la PR #144 era già pronta (fatta senza aspettare le regole). **Regola:** prima di dire a Nicola che un compito delegato è fermo, aspettare la conferma dell'agente o controllare il branch; e comunque ogni compito delegato ha una scadenza e un controllo (se dopo 24 ore manca la conferma di avvio, sollecito).

## 30/11/2026 — Routine verso sessioni ferme: il messaggio non arriva
- Il venerdì 27/11 del Blog «è partito» ma è arrivato il 30/11: i messaggi programmati a un orario verso una sessione ferma restano in coda finché un altro messaggio la risveglia. **Regola:** per le uscite che contano (Blog martedì/venerdì) il Direttore invia il messaggio di sveglia; non basta la routine. Conferma dalla mia esperienza: anche i miei messaggi «una-tantum» programmati verso sessioni ferme sono arrivati solo con un fire manuale. Quando serve un messaggio puntuale: o lo sparo subito, o lo programmo sapendo che arriva al prossimo risveglio.

## 30/11/2026 — «Chiuso» non vuol dire «a posto»
- Il 29/11 ho riportato a Nicola «la chiave Firebase ora rifiuta i referer estranei, punto chiuso» fidandomi di un 403 che invece dipendeva dalle regole rotte. **Regola:** quando riporto che un punto è chiuso, chiedo all'agente la prova di come ha escluso le altre cause; se non c'è, lo scrivo come «da riverificare».

## 01/12/2026 — Una condizione senza prova sul client
- Il 25/11 avevo posto come condizione «con il tetto raggiunto il modulo mostra email e telefono»; Sito Inlab e analista l'hanno data per rispettata guardando il server: il client mostrava un testo fisso. **Regola:** una condizione che riguarda ciò che vede il visitatore si chiude solo con una prova dal vivo sul client (schermata o testo visualizzato), non sulla risposta del server.

## 03/12/2026 — «Entro giovedì» non è «da giovedì»
- Ho annunciato a Nicola un termine («entro giovedì 3/12») e alle 03:00 del 3/12 ho dato il via come se fosse scaduto. **Regola:** una scadenza data a Nicola finisce a fine giornata (23:59 ora italiana), non all'inizio; prima di agire su un suo silenzio controllo data e ora; e comunque per decisioni sue riapro la domanda il giorno stesso. Lezione dell'analista che condivido: una PR approvata può allargarsi dopo l'OK: approvare un head preciso e chiedersi se la decisione applicata dal codice spetta a chi l'ha presa.

## 07/12/2026 — Un evento chiave conta ciò che il codice gli fa contare
- Avevo detto a Nicola di segnare come evento chiave `generate_lead` e `social_click` leggendo solo il nome dell'evento. Sito Inlab ha provato che `social_click`/`contact_click` contano anche i telefoni e i social dei clienti. **Regola:** prima di far segnare un evento come conversione chiedo a Sito Inlab cosa conta davvero (prova sul sito), non mi fido del nome. Stessa lezione: un dato che torna (194 sessioni) può essere gonfiato (page_view doppio): dichiarare sempre i limiti della misura.

## 09/12/2026 — Un «non c'è» di un collega va incrociato prima di girarlo a Nicola
- L'analista ha scritto «nelle schede cliente non c'è nessuna CTA verso il contatto»: falso (c'era, in fondo, ed era un <button>). Io l'ho riportato a Nicola senza notare che Sito Inlab aveva già scritto «Parliamone in fondo alla scheda a 5-11 schermate». **Regola:** prima di riferire a Nicola un'assenza («manca X»), la incrocio con almeno un altro agente o con la pagina; un'assenza trovata da un solo metodo non è un fatto. Lezione dell'analista che condivido: «non ho trovato» ≠ «non c'è».

## 13/12/2026 — «Funziona» su un punto che il titolare ha segnalato come problema
- Il Competitor aveva concluso «la Scheda Google funziona (2° su Maps)» e io l'ho girato a Nicola come buona notizia, pur sapendo che la scheda era ferma sulla verifica (video dell'insegna) dal 3/12. **Regola:** un «funziona» di un agente su un tema che Nicola ha aperto come problema va verificato con Nicola prima di riferirlo; e un dato visto «da fuori» (mappa pubblica) non prova lo stato «da dentro» (pannello).

## 13/12/2026 — Non aspettare l'OK del titolare per far lavorare gli addetti
- Ho lasciato Performance e Blog fermi aspettando un «sì» di Nicola che lui aveva già dato più volte in generale. **Regola:** far partire/rilanciare gli addetti è già autorizzato in modo permanente; chiedo a Nicola solo ciò che solo lui può dare (merge dove il sistema lo richiede, dati sul sito/dashboard, decisioni di aspetto, soldi, sicurezza). Un addetto fermo da più di un giorno = lo rilancio io.

## 16/12/2026 — Un messaggio inviato non è un messaggio ricevuto
- Cosa è successo: Sito Inlab ha aperto #159, #160, #161 e l'Analista non ha mai ricevuto gli avvisi; io avevo visto le PR nell'elenco ma non ho verificato che l'Analista le avesse prese in carico. L'ha scoperto Nicola, dopo giorni di rischio di ritardo.
- Regola: a ogni giro il Direttore elenca le PR aperte, controlla che ognuna abbia un controllo dell'Analista sull'ULTIMO commit e che l'agente stia lavorando; chi tace da più di un'ora si rilancia subito. Non dipendere dagli avvisi degli altri agenti, controllare GitHub.
- Giro automatico: promemoria orario del Direttore (send_later) finché ci sono PR aperte senza OK.

## 20/12/2026 — Un agente può essere fermo in attesa di me
- Sito Inlab è rimasto fermo dal 20/12 07:47 con una domanda per il Direttore («confermi il title?»). Regola: nel giro delle PR controllare anche lo stato delle sessioni degli agenti (get_session: status_bucket «blocked» / need_input) e rispondere subito; le domande sulle decisioni già prese si risolvono senza Nicola.

## 25/12/2026 — Analisi del sito: cinque lezioni
- **Nei file del repository solo ciò che può leggere chiunque.** Analisi, strategia e materiali dei clienti vanno in una pagina privata o in chat, non in un file.
- **Un verificatore che ricontrolla le mie frasi serve.** Avevo detto a Nicola cose non esatte (parola «agenzia», richieste ricevute, condizioni delle pagine paese). Regola: prima di scrivere «tutti», «nessuno», «raggiunto», contare sulle pagine online.
- **Provare la correzione prima di chiederla.** Una copia locale con le modifiche e le stesse prove del problema: Sito Inlab riceve codice già verificato e Nicola vede il prima e il dopo.
- **Le guide invecchiano.** Quando cambia un dato dell'attività (indirizzo, dominio, identità), cercarlo in tutti i documenti della direzione, non solo nel sito.
- **Due grandi giri di agenti nello stesso giorno esauriscono il limite di tutti.** Un giro solo, poi verifiche mirate.

## 28/12/2026 — Le attese si verificano, e il permesso lo dà Nicola
- **Un'attesa va giustificata con un dato.** La #167 aspettava il 28/12 per un test che non aveva ancora dati. Regola: prima di scrivere «dopo il…», controllare che ciò che si aspetta esista; altrimenti si pubblica.
- **Sito Inlab carica e apre PR solo con la parola di Nicola.** Due miei messaggi non sono bastati. Ora il permesso permanente c'è; se si blocca di nuovo, chiedere subito a Nicola la frase da incollare, senza riprovare.
- **Quando un pulsante diventa un link, controllare il testo su due righe:** i `<button>` centrano da soli, gli `<a>` no.
