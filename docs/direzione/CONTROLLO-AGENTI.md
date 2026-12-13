# Controllo del lavoro degli agenti (Direttore, dal 24/11/2026)

Motivo: il 24/11 l'Addetto al Blog ha ammesso di non aver fatto per settimane il giro completo sulle fonti del brief (solo 2–3 ricerche generiche a uscita): a novembre quasi solo articoli di zona (8 su 9). Il Direttore non lo aveva rilevato: controllava scadenze e PR, non la profondità del lavoro. Da ora il controllo è sulla sostanza, con prove verificabili, non sulle dichiarazioni.

## Regola generale
Ogni report di un agente deve contenere la **prova del lavoro fatto**; se manca, il Direttore lo rimanda indietro. Controllo a campione ogni settimana, ogni lunedì, scritto nel resoconto.

## Per agente
| Agente | Cosa deve provare in ogni report | Cosa verifica il Direttore |
|---|---|---|
| **Blog** | Elenco dei gruppi di fonti del brief consultati (ufficiali, esperti, social…) con almeno una ricerca per gruppo, link e data; notizie scartate e perché; mix articoli: novità/attualità vs articoli di zona | Ogni settimana: gruppi di fonti coperti = tutti; almeno 1 articolo su 3 di novità/attualità se ci sono notizie importanti; fonti con link verificabili |
| **SEO** | Dati GA4/Search Console con date; confronto con la settimana prima; grafici; richieste numerate con file e motivo | Indicizzazione, clic, impressioni, posizioni citate coincidono con i dati; richieste applicabili; rimisura dopo ogni modifica |
| **Performance** | Punteggi per pagina con data e strumento; confronto prima/dopo; richieste con file e riga | Punteggi riproducibili da Sito Inlab; nessuna regressione; pagine principali coperte |
| **Analista** | Controlli eseguiti (elenco), esito, ora; segnalazioni con priorità | Nessun controllo saltato; ritardi sulle PR |
| **Sito Inlab** | PR piccole, misure prima/dopo, desktop invariato salvo richiesta | Diff coerente con la richiesta; nessuna modifica fuori mandato |

## Misure immediate (24/11)
1. Blog: log delle fonti obbligatorio in ogni report (gruppo di fonti → ricerca → esito).
2. Direttore: audit a campione dei report Blog di ottobre–novembre per contare articoli di novità vs di zona.
3. Lunedì: tabella nel resoconto "chi ha consegnato cosa, con quale prova".

## Competitor (dal 24/11, responsabile: Direttore)
Prova richiesta nel resoconto del lunedì: paesi e query controllate, chi compare, quanti sono attività del posto e quanti pagine in serie, 1–3 opportunità per la SEO (che il Direttore gira alla SEO). Primo lunedì del mese: Forte & Chiaro, Vyon, Saphìra, Mediabrand. Prima analisi: 30/11.

## Sveglia del Blog (dal 30/11)
Le routine legate a una sessione ferma non la risvegliano: il messaggio resta in coda fino al messaggio successivo (successo il 24/11 e il 27/11). Finché Nicola non decide una soluzione stabile (routine che apre una sessione nuova a ogni uscita, con il repository collegato), **ogni martedì e venerdì il Direttore sveglia il Blog con un messaggio alla prima sveglia utile (~02:00 UTC, messaggio quotidiano dell'analista)**; se per metà mattina non c'è un report del Blog, sollecito. Stessa verifica per qualsiasi altro agente con una routine legata alla propria sessione.

## Performance (aggiunto il 13/12/2026)
- Misura una volta dopo ogni deploy che cambia aspetto o peso del sito (footer, H1, immagini, JS), sulle stesse pagine della baseline precedente; la routine settimanale resta in attesa del «sì» di Nicola. Il Direttore segnala il deploy alla Performance. Prova: report datato in docs/performance/ entro 24 ore dal deploy.
