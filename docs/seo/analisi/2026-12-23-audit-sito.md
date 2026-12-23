# Audit SEO del sito, 23/12/2026

**Richiesta di Nicola (23/12):** "analizza il sito e pensa come ottimizzarlo".

**Fonti:**
- crawl di tutte le 289 pagine della sitemap, online, del 23/12;
- dati Search Console e SerpApi già raccolti il 14 e il 21/12 (non ripetuti: regola crediti).

## 1. Tecnica: il sito è pulito

| Controllo | Esito |
|---|---|
| Pagine che rispondono | 289/289 |
| Title e description | tutti presenti e tutti diversi |
| H1 | uno per pagina |
| Canonical | corretti |
| Noindex in sitemap | nessuno |
| Dati strutturati | ProfessionalService/LocalBusiness, breadcrumb, servizi e FAQ su tutte le pagine |
| Testo | pagine agenzia: mediana 746 parole; gestione social: 575; blog: 1.664 |

**Conclusione:** non c'è un errore tecnico che frena il sito. Il problema non è nel codice.

## 2. Cosa frena davvero (dai dati)

1. **Google visita poco il sito.**
   - La pagina di Castellaneta non è stata riletta dal 03/10, Massafra dal 06/10.
   - È il segno di un sito con **poca autorevolezza**, cioè pochi siti esterni che lo citano o lo linkano.
   - Per "agenzia di comunicazione castellaneta", nella prima pagina ci sono **PagineGialle, PagineBianche, ReteImprese, Confindustria Taranto** (con un concorrente, Vyon) e Facebook. InLab non compare in questi elenchi.
2. **Le schede dei clienti sono le pagine più viste, ma le più corte**: mediana 339 parole, minimo 243. Portano le ricerche sui nomi dei clienti (496 impressioni in 90 giorni).
3. **Immagini dei lavori senza descrizione.**
   - 266 immagini hanno alt vuoto: copertine dei reel e grafiche nelle schede cliente (circa 11 per scheda), 20 sulla home.
   - Per Google sono invisibili: si perde Google Immagini e il collegamento tra la foto e il cliente o il paese.
4. **Scheda Google:** 1ª nella mappa a Castellaneta, ma 0 risposte alle recensioni e nessuna recensione nuova da 2 mesi.

## 3. Piano

### A. Fuori dal sito: Nicola, impatto più alto

| # | Azione | Perché |
|---|---|---|
| A1 | **Link dai siti fatti da voi**: nel footer dei siti dei clienti (Lumina/Ricciardi e gli altri siti realizzati), "Sito realizzato da InLab Communication" con link a /siti-web. Solo con il consenso del cliente | Sono link veri e a tema, il segnale più forte che possiamo ottenere |
| A2 | **Schede negli elenchi locali**, con nome, indirizzo e telefono identici alla scheda Google (InLab Communication, Via Roma 70, 74011 Castellaneta): PagineGialle/PagineBianche, ReteImprese, Bing Places, Apple Business Connect, Facebook | Sono proprio i siti che Google mette in prima pagina per la nostra ricerca |
| A3 | **Vetrina delle imprese di Confindustria Taranto**, se avete i requisiti | C'è già un concorrente, ed esce in prima pagina |
| A4 | Scheda Google: 10 risposte alle recensioni, poi 1–2 recensioni nuove a settimana; targa e video | Mantenere il 1° posto nella mappa |

### B. Sul sito: Sito Inlab, rischio basso

| # | Richiesta | Dettaglio |
|---|---|---|
| B1 | **Alt descrittivo sulle immagini dei lavori**: copertine dei reel e grafiche nelle schede cliente e sulla home | Formato: "Reel per {cliente}, {settore} a {paese}". Tenere `alt=""` solo per le immagini decorative (logo ripetuto, sfondi). Togliere `aria-hidden` dove l'immagine è contenuto. Nessun cambio visibile |
| B2 | **Schede cliente più complete**: una sezione "Cosa abbiamo fatto" con servizi, periodo e paese, più i risultati **solo se verificati** (`RISULTATI-CLIENTI-VERIFICATI.md`) | Prima le 5 schede con più ricerche: Hermitage, Sublime Tentazione, DIRAM, Paresteta, Occhi Blu. I testi li scrivo io, con i dati veri di Nicola. Cambio visibile di contenuto: serve l'OK di Nicola |

### Misura

- **A1–A3:** numero di siti che linkano a InLab (Search Console → Link), da misurare oggi e il 18/02. Data dell'ultima scansione di Castellaneta: oggi 03/10, obiettivo riletta entro il 31/01.
- **B1:** impressioni da Google Immagini (Search Console, tipo di ricerca "Immagini"), dal merge al 18/02.
- **B2:** impressioni e posizione per i nomi dei 5 clienti; prima del cambio: Hermitage 121 impressioni, posizione 10 (90 giorni). Ricontrollo il 18/02.

## Tre righe

- **Imparato:** un sito tecnicamente pulito che Google rilegge ogni 2–3 mesi ha bisogno di segnali da fuori, non di altre modifiche al codice.
- **Cambio:** metto al primo posto i link e gli elenchi locali, prima dei ritocchi alle pagine.
- **Insegno:** ogni sito che facciamo per un cliente può portare un link a InLab, con il suo consenso.
