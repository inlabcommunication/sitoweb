# Date di ultima modifica nella sitemap (`<lastmod>`)

Regola (Direttore e SEO, 30/11): **solo date vere**. Una pagina prende la data del giorno in cui cambia davvero il **suo** contenuto principale, non quella del giorno in cui cambia qualcosa di comune a tutto il sito.

## Come si calcola
- **Articoli del blog:** la loro data di pubblicazione o di aggiornamento («updated»).
- **Pagina /blog:** la data dell'articolo più recente.
- **Tutte le altre pagine:** a ogni deploy si calcola un'impronta (un codice breve) di titolo, descrizione e contenuto principale della pagina.
  - Se l'impronta è uguale a quella del deploy precedente, la data resta quella di prima.
  - Se è cambiata, la pagina prende la data del deploy.
  - Una pagina nuova prende la data del deploy.
  - Una pagina mai cambiata da quando esiste il registro non ha data, perché è meglio nessuna data che una data inventata.
- Le impronte e le date stanno nel registro `/lastmod-state.json` del sito online. Il deploy successivo lo rilegge; se non riesce, riprova una volta.
- **Se il registro non si legge** (L2, audit 01/12):
  - con un 404 vero, cioè un registro che non esiste ancora, si parte dalle impronte dell'ultimo invio IndexNow;
  - con un altro errore dopo 2 tentativi (timeout, 5xx, risposta non valida), **il deploy di produzione si ferma** e resta online quello precedente, con il suo registro, così le date accumulate non si perdono mai. Basta rifare il deploy;
  - solo in emergenza, la variabile `LASTMOD_ALLOW_RESET=1` su Vercel fa ripartire le date da zero.

## Cosa NON conta per la data
Questi blocchi sono uguali o quasi su molte pagine. Sono segnati nel codice con `data-lastmod="ignore"`, un segno invisibile che non cambia l'aspetto della pagina:
- il menu in alto e il piè di pagina;
- «Dal blog: idee per le attività di …» nelle pagine città;
- i link alle altre città («Agenzia anche in queste città», «Operiamo anche nei paesi vicini»);
- «Continua a leggere» in fondo agli articoli.
- le call to action uguali su tante pagine: «Parliamone» / «Richiedi un preventivo» in fondo a schede cliente, servizi e città, e «Iniziamo insieme» in fondo ai casi studio (dal 07/12).

Quindi:
- un articolo nuovo non cambia la data delle pagine città, anche se compare nel loro blocco «Dal blog»;
- un lotto di città nuove non cambia la data delle altre città.

## Prova fatta (30/11, build locali con registro servito in locale)
1. **Articolo finto che cita Taranto:**
   - l'articolo compare nel «Dal blog» della pagina di Taranto, ma nessuna pagina città prende la data;
   - prendono la data di oggi l'articolo, `/blog` e la pagina dell'autore, dove l'elenco degli articoli è il contenuto principale.
2. **Frase cambiata nella FAQ di Taranto:** prendono la data di oggi solo le 4 pagine di Taranto in sitemap. La pagina dell'autore conserva la data della prova 1.
3. **Scritta aggiunta nel piè di pagina:** nessuna pagina prende la data.

## Per chi aggiunge blocchi nuovi
Un blocco che ripete contenuti di altre pagine (elenchi di articoli, città, casi correlati, date o orari) va segnato con `data-lastmod="ignore"` sul suo elemento esterno.

## IndexNow (Direttore 03/12)
IndexNow usa la stessa impronta: avvisa Bing e gli altri motori solo delle pagine il cui contenuto principale è cambiato. Un articolo nuovo fa segnalare l'articolo, `/blog` e la pagina dell'autore, non le 262 pagine del sito.

Al primo deploy con questa regola le impronte salvate (quelle complete di prima) non coincidono, quindi parte un invio completo una volta sola. Resta comunque il limite di un invio ogni 24 ore.

## Riallineamento una tantum (Direttore 07/12)
Un cambio di solo markup comune a molte pagine (per esempio le call to action passate da pulsante a link) cambia l'impronta di tutte quelle pagine senza cambiarne il contenuto.
- `LASTMOD_REBASE` in `scripts/prerender.ts` è un nome; il registro salva l'ultimo nome usato (`rebase`).
- Al primo deploy con un nome nuovo:
  - le pagine prendono l'impronta nuova e **tengono la data** che avevano;
  - le pagine nuove prendono la data di oggi;
  - IndexNow adotta le impronte nuove **senza inviare**, e le pagine che erano già in coda restano in coda.
- Dai deploy successivi non fa niente: il nome coincide.
- Primo uso: `cta-link-2026-12-07`, con la PR #153. Prova con il registro e lo stato IndexNow di produzione: 284 URL, lastmod identici su tutte le pagine, in coda solo le 2 pagine che lo erano già.
- **Regola:** si cambia il nome solo in un deploy senza altri cambi di contenuto, perché un cambio vero in quello stesso deploy non prenderebbe la data. Va deciso con il Direttore.
