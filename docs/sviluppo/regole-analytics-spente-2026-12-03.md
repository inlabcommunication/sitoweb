# Passo 2 (P1 volume, opzione B): regole Firestore con le statistiche interne spente

**Va fatto solo dopo** che il passo 1 è online, cioè quando il sito non scrive più su `analytics_events`. Lo fa Nicola quando il Direttore lo indica, con Sito Inlab e l'Analista pronti a controllare.

## Istruzioni per Nicola (3 righe)
1. Firebase console → Firestore Database → Regole: cancella tutto il testo e incolla **l'intero** file `docs/sviluppo/firestore-rules-analytics-spente-2026-12-03.rules` (72 righe).
2. Premi **Pubblica** e avvisa il Direttore («pubblicato»): Sito Inlab e l'Analista controllano subito sito, dashboard e Statistiche.
3. Se qualcosa non va, incolla **l'intero** file `docs/sviluppo/firestore-rules-ripristino-2026-12-03.rules` (86 righe: le regole di oggi) e premi Pubblica.

## Cosa cambia
Cambia solo il blocco `analytics_events`:
- **prima:** chiunque poteva creare eventi (con i controlli sui campi);
- **ora:** nessuno, nemmeno l'admin (`allow create, update: if false`);
- lo storico resta leggibile e cancellabile solo dall'admin.

## Prova (emulatore Firestore, 03/12): 7 su 7
- Visitatore che scrive un evento valido: rifiutato.
- Admin che scrive un evento: rifiutato.
- Visitatore che legge lo storico: rifiutato.
- Admin che legge lo storico: ok.
- Contenuti del sito e articoli pubblicati: leggibili da tutti.
- Lead: ancora vietati al browser.

## Per riaccendere le statistiche interne
- In `src/lib/analytics.ts`: `INTERNAL_ANALYTICS_ENABLED = true`.
- Poi pubblicare le regole del file di ripristino.
