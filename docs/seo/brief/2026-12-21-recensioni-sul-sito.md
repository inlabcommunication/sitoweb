# Recensioni Google sul sito: parere SEO (21/12/2026)

> **Correzione del 27/12 (dal Direttore):** l'unico `generate_lead` dei 90 giorni era una **prova del 01/10**, non una richiesta vera. Le richieste vere salvate fino al 03/11 sono **0**. Dove questo documento dice "1 lead", la base giusta è **0 lead veri**.

Richiesta di Nicola (21/12, tramite Direttore): recensioni Google visibili sul sito, aggiornate in automatico.
Dati: scheda InLab 5,0 con 10 recensioni, 7 con testo, tutte di circa 2 mesi fa, 0 risposte (SerpApi, 21/12).

## Parere in breve

1. **Sì alle recensioni visibili.** Sono la prova più forte per chi arriva da Google e non ci conosce.
   - Oggi il sito ha 1 lead in 90 giorni.
   - Le pagine più viste sono quelle dei clienti, dove si decide se fidarsi.
2. **No ai dati strutturati `Review` / `AggregateRating` per InLab.** Google non mostra le stelle per recensioni che un'attività pubblica su se stessa nel proprio sito, nemmeno se vengono da Google (linee guida "self-serving reviews", 2019, per LocalBusiness e Organization). Aggiungerle non porta stelle e rischia di essere letto come markup ingannevole. Le stelle su Google restano quelle della scheda.
3. **Niente widget di terze parti con script esterni.** Rallentano la pagina, possono spostare il layout e caricano cookie di terzi prima del consenso.

## Dove e quante

| Pagina | Cosa | Perché |
|---|---|---|
| **/contatti**, sopra o accanto al modulo | 3 recensioni brevi, più "5,0 su Google · 10 recensioni" con link alla scheda | È il punto della decisione: H1 «Vai al modulo» porta qui |
| **Home**, nella sezione clienti o prima della call to action finale | Una fascia con 3 recensioni a rotazione, stessa grafica del sito | Prima impressione. Serve l'OK di Nicola sulla grafica (regola design) |
| **/chi-siamo** | 2 recensioni che nominano Nico e Ilaria (Montervino, Filippo Sorino) | Confermano "due liberi professionisti" con parole dei clienti |
| **Schede cliente** | Solo la recensione **di quel cliente**, se è sicuro che sia lui (es. Nunzio Putignano → /cliente/nunzio-putignano) | Mai recensioni di altri sulla scheda di un cliente. Nessuna associazione indovinata |

Massimo 3 per pagina. Solo recensioni con testo, quelle con solo stelle no.

## Come attribuirle (regole)

- Nome dell'autore com'è su Google, stelle, data relativa ("2 mesi fa"), scritta "Recensione Google" e link alla scheda.
- **Testo originale, senza modifiche.** Si può accorciare solo con "…" e link al testo intero.
- **Niente scelta ingannevole.** Mostrare sempre il voto medio e il numero totale reali.
- Le recensioni nominano "Giusi/Giusy" (2 recensioni): vanno bene così come sono, è il testo del cliente.

## Aggiornamento automatico: come (controllo tecnico di Sito Inlab)

- **Fonte:** Google Places API (Place Details, place_id `ChIJteUHKTufnSQRhDWEjdzD-AE`), chiamata **dal server** (funzione Vercel o in fase di build/prerender), mai dal browser. La chiave resta solo nelle variabili d'ambiente.
- **Limiti da verificare da Sito Inlab sulle regole attuali di Google Maps Platform:**
  - l'API restituisce poche recensioni (massimo 5);
  - le regole chiedono l'attribuzione a Google e limitano la conservazione dei contenuti (cache);
  - l'API ha un costo per chiamata: basta un aggiornamento al giorno.
- **Nell'HTML pre-generato**, così le recensioni si vedono subito, senza salti di layout e anche senza JavaScript.
- **Se l'API fallisce:** si mostrano le ultime recensioni salvate o niente, mai un box vuoto o un errore.

## Richieste per lo sviluppo

| # | Cosa | Priorità |
|---|---|---|
| RV1 | Funzione lato server che legge recensioni, voto e totale dalla scheda Google (Places API), 1 volta al giorno, con fallback | alta |
| RV2 | Blocco recensioni su **/contatti** (3 recensioni, voto e totale, link alla scheda) | alta |
| RV3 | Blocco su **/chi-siamo** (2 recensioni che citano Nico e Ilaria) | media |
| RV4 | Fascia sulla **home**: solo dopo l'OK di Nicola sulla grafica | media |
| RV5 | Recensione del cliente sulla sua scheda, solo con corrispondenza certa (oggi: Nunzio Putignano) | bassa |
| — | **Non** aggiungere `Review`/`AggregateRating` al JSON-LD di InLab | — |

**Misura → obiettivo → ricontrollo:**
- oggi 1 `generate_lead` in 90 giorni;
- obiettivo: primi lead dal modulo con il blocco recensioni attivo (insieme a H1, H2 e C1);
- ricontrollo il 18/01 e a fine febbraio.

**Collegamento:** più recensioni e più risposte sulla scheda = blocco più convincente. Il piano della scheda (10/10 risposte, 20 recensioni) resta la priorità di Nicola.
