# Diario delle lezioni: Addetto SEO

Lo rileggo ogni lunedì, prima dell'analisi settimanale. Ogni voce indica: cosa è successo, la lezione e la regola che ne è nata.

## Errori e come li evito
- **Ottobre: messaggio mandato alla sessione sbagliata** (il Competitor invece del Direttore). Ora faccio sempre `get_session` e verifico il titolo prima di scrivere.
- **Ottobre: chiave dell'account di servizio stampata in un log di errore.** Ora non stampo mai variabili d'ambiente né risposte grezze di autenticazione. Le chiavi si usano solo come `$NOME`.
- **Novembre: dichiarato un problema sulla data `datePublished` senza averlo verificato.** Era sbagliato e l'ho ritirato. Ora prima di segnalare un problema controllo il codice e l'HTML in produzione.
- **12-23/11: ho scritto io "servono alcuni mesi" nelle FAQ di gestione social,** contro il messaggio commerciale di Nicola. Prima di proporre un testo commerciale controllo le decisioni di Nicola in MANDATO-MASTER.

## Scoperte dai dati
- **Prova di Google sugli articoli nuovi (26-30/10):** `reel-o-post` e `tracking-pixel` sono andati in prima pagina per pochi giorni e poi sono scesi. Chi risponde subito alla domanda e tiene il lettore resta in alto (linee guida §12).
- **Prima del 24/10 il blog aveva 0 impressioni.** Dal 24/10 al 20/11 i primi 5 articoli ne hanno fatte 912. Il blog porta visibilità, ma per ora quasi nessun clic: 5 clic sono di `tracking-pixel`.
- **Mappe:** sulle ricerche locali (agenzia + paese) Google Maps prende la maggior parte dei clic. Per i lead conta la Scheda Google, non solo il sito.
- **Trends (24/11):** "geo seo" in Italia è intermittente e "seo chatgpt" è quasi a 0. Per la GEO non serve una pagina dedicata: basta una sezione su una pagina che vende.
- **IndexNow e Bing:** Bing ha letto la sitemap da solo (229 pagine). Le richieste di indicizzazione su Google restano utili per le pagine nuove non scoperte.

- **Core update di novembre (segnalato dal Blog il 25/11):**
  - fonte: Search Status Dashboard; partito intorno al 10/11, con rilascio fino a 2 settimane;
  - il calo delle impressioni delle pagine agenzia del 16-20/11 può dipendere dall'aggiornamento e non solo da R9;
  - il 30/11 confronto le date sulla dashboard ufficiale prima di attribuire la causa;
  - lezione: prima di dare la colpa a una nostra modifica, controllo se Google ha fatto aggiornamenti in quelle date.

- **Core update di dicembre (dal Blog, 01/12):** è preannunciato e non ancora attivo. Secondo Search Engine Land riguarderà le ricerche lunghe e complesse e i risultati personalizzati. Quando parte, le misure dei test (T1, T2, lotto 9) vanno lette tenendone conto.

- **Spam update dell'08-09/12 (dal Blog, 12/12):** è caduto nella settimana dei test T1, T4 e K1-K2. Prima di leggere variazioni di quei giorni, controllo la Search Status Dashboard.

## Regole nate dalle lezioni
1. Ogni richiesta a Sito Inlab ha misura prima, obiettivo e data di ricontrollo (2-4 settimane), poi l'esito scritto: funzionato, no o da riprovare.
2. Ogni analisi del lunedì ha 1-2 grafici e la sezione "Per il Blog: cosa funziona".
3. Ogni analisi finisce con tre righe: cosa ho imparato, cosa cambio, cosa insegno a un collega.
4. Le novità che porta il Blog e i dati del Competitor entrano nei brief: li cito come fonte.
5. Prima di ogni diagnosi su un calo o una crescita controllo la Search Status Dashboard di Google per aggiornamenti nelle stesse date.

## Rilettura settimanale
| Data | Riletto | Lezione nuova della settimana |
|---|---|---|
| 24/11/2026 | sì (prima stesura) | il messaggio commerciale di Nicola (tempi dei risultati) viene prima delle formule di prudenza |
| 14/12/2026 | sì | nei messaggi riassumo dalla tabella, non a memoria: avevo scritto "i concorrenti rispondono tutti", la tabella diceva solo Forte & Chiaro (corretto dal Competitor) |
| 22/12/2026 | sì | core update di dicembre dal 2 al 18/12 (fonte: Blog, comunicato Google del 16/12): il calo dei clic del 14-19/12 cade dentro l'update, quindi i confronti si fanno dal 19/12 in poi |
| 27/12/2026 | sì | una percentuale va calcolata sul gruppo di cui si parla: il 95,1% era di tutto il sito, le pagine paese erano al 94,9%. Un test di title su pagine che Google non rilegge non si può valutare |
