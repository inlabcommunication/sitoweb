# Messaggi di errore per i visitatori (M1, audit dell'analista 01/12)

Regola: quando un modulo del sito non riesce a salvare una richiesta, il visitatore deve **sempre** vedere un modo per contattarci: email **e** telefono. Una richiesta vera non deve mai perdersi in silenzio, nemmeno quando il tetto giornaliero dei lead è pieno, per esempio per colpa di uno spam.

## Come funziona
- Il **server** scrive il messaggio per il visitatore nel campo `message` della risposta e aggiunge un `code` leggibile dalle macchine. Il campo `error` resta per compatibilità.
- Il **sito** mostra sempre `message` quando c'è (`src/lib/serverMessage.ts`), mai un testo fisso legato al codice HTTP. Se `message` manca (risposta non JSON, errore della piattaforma) mostra un testo di riserva che dà comunque email e telefono.
- Il testo è mostrato come testo semplice, non come HTML, ed è lungo al massimo 400 caratteri.

## Regola per ogni endpoint

### Modulo contatti e download delle presentazioni (`/api/lead`)
| Caso | Stato | `code` | Cosa vede il visitatore |
|---|---|---|---|
| Dati non validi | 400 | `invalid` | «Controlla i dati inseriti e riprova», più email e telefono |
| Troppi invii dallo stesso indirizzo (5 all'ora) | 429 | `rate_limited` | «Riprova tra un'ora», più email e telefono |
| **Tetto giornaliero pieno** (200 lead) | 429 | `daily_cap` | «Non riusciamo a salvare la richiesta», più email e telefono; **nessun** «riprova tra un'ora» |
| Presentazione non disponibile | 404 | `no_document` | «Il documento non è disponibile», più email e telefono |
| Database non raggiungibile | 503 | `unavailable` | come il tetto pieno |
| Nuovo download con pass scaduto | 403 | — | si riapre il modulo, senza messaggio |

### Chat (`/api/chat`)
Il client mostra sempre il campo `reply` del server, sia quando la risposta va bene sia quando c'è un errore. Questi messaggi danno email e telefono:
- troppi messaggi in poco tempo;
- assistente molto richiesto oggi;
- database fermo;
- errore tecnico.

Se il server non risponde affatto, il client mostra «Problema di connessione», più email e telefono.

## Prova (emulatore Firestore, 01/12)
- 6° invio dallo stesso indirizzo → 429 `rate_limited` con i contatti.
- Contatore portato a 200/200 → 429 `daily_cap` con i contatti, e 0 lead salvati in più.
- Database non raggiungibile (chiave non valida) → 503 `unavailable` con i contatti.
- Risposta non JSON → testo di riserva con i contatti.

## Per chi aggiunge un endpoint nuovo
Ogni errore che può vedere un visitatore va scritto nel server come `message`, con email e telefono quando la richiesta non è stata salvata. Il client lo mostra così com'è.
