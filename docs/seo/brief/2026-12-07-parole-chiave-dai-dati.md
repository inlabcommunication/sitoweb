# Brief: parole chiave dai dati (07/12/2026)

**Analisi:** `docs/seo/analisi/2026-12-07-analisi-argomenti-e-parole-chiave.md`, con i dati di Search Console e GA4 sui 90 giorni.

## Richieste per lo sviluppo: Sito Inlab
Un commit per punto.

### K1. Title della scheda Pizzeria Hermitage (`src/data/clientSeo.ts`, voce `pizzeria-hermitage`)
- **Oggi:** `title: 'Video a Laterza: Pizzeria Hermitage | InLab'`
- **Nuovo:** `title: 'Pizzeria Hermitage, Laterza: i video | InLab'`
- **`label`:** resta "Video a Laterza", quindi H1 e description non cambiano.
- **Perché:**
  - in 90 giorni le ricerche "hermitage laterza" e "pizzeria hermitage laterza" hanno fatto 88 impressioni e 0 clic, in posizione 10;
  - le schede con il nome del cliente all'inizio del title (Sublime Tentazione, Sottoscala) prendono clic, quelle con il servizio all'inizio no.
- **Vale anche per** la voce gemella `pizzeria-ermitage`, che usa la stessa riga.

### K2. Title della scheda Ottica Occhi Blu (`src/data/clientSeo.ts`, voce `ottica-occhiblu`)
- **Oggi:** `title: 'Video e social a Castellaneta: Ottica Occhi Blu'`
- **Nuovo:** `title: 'Ottica Occhi Blu, Castellaneta: video e social | InLab'`
- **Perché:** "ottica occhi blu castellaneta" fa 11 impressioni, 0 clic, posizione 7.

### K7. Acquaviva delle Fonti: nessuna modifica
La pagina parla già di siti web (intro, focus "Un sito che lavora per te") e ha 2 link a `/siti-web`, verificato online il 07/12. Per "realizzazione siti web acquaviva delle fonti", in posizione 12, non serve cambiare niente: rimisuro il 18/01.

**Gruppo di controllo:** Nunzio Putignano, DIRAM e Villa Natia non cambiano.

**Misura:**

| Pagina | Prima (90 giorni) | Obiettivo | Ricontrollo |
|---|---|---|---|
| Hermitage | 0 clic, posizione 10 | posizione < 8, almeno 1 clic | 18/01 |
| Occhi Blu | 0 clic, posizione 7 | almeno 1 clic | 18/01 |

## Per Nicola, fuori dal codice
1. **GA4, 2 minuti:**
   - Amministrazione → Eventi;
   - segna come "evento chiave" SOLO `generate_lead`, che vale sia per il modulo sia per il chatbot. `social_click` no: oggi conta anche i link ai social dei clienti (correzione di Sito Inlab in arrivo).
   - Oggi GA4 non conta nessuna conversione.
2. **Dashboard, scheda Pizzeria Hermitage, descrizione.**
   - **Oggi:** "Pizzeria di Laterza: abbiamo realizzato i video come professionisti esterni".
   - **Proposta:** "Pizzeria Hermitage di Laterza: abbiamo girato i video per raccontare la pizzeria, il forno e il lavoro in sala." Va bene solo se è vero; altrimenti Nicola scrive cosa abbiamo fatto davvero.

## Per il Blog (inviato direttamente)
Argomenti e regole sono nella sezione 2 dell'analisi:
- articoli pratici sui formati per settore;
- "Instagram + Google";
- una scheda cliente linkata in ogni articolo;
- novità legali al massimo 1 al mese.
