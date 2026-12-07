# Analisi forte del sito — piano del Direttore (richiesta di Nicola, 07/12/2026)

**Obiettivo:** un'analisi fatta da tutto il team, ognuno per il suo compito, e ottimizzazioni su tutti i fronti (soprattutto SEO) basate sui dati, non a caso. Obiettivo di Nicola: **5 richieste di contatto al mese**.

## Punto di partenza (dati SEO, 90 giorni: Search Console 06/09–05/12, GA4 fino al 06/12)
- 3.700 impressioni, 82 clic; **metà dei clic arriva dalla home** (40 su 82, CTR 12,9%).
- GA4: 194 sessioni (solo chi accetta i cookie). Contatti: 1 modulo, 2 chat aperte, 5 clic ai social. **In GA4 nessun evento è segnato come «evento chiave»**: le conversioni non si contano.
- Le pagine più viste sono i lavori (/clienti 379, /casi-studio 187, schede cliente); su Google si cercano i **nomi dei clienti** (252 impressioni su 15 ricerche).
- «Agenzia di comunicazione + città»: 271 impressioni, 0 clic, quasi tutte da Ferrara (posizione 48-85). Le pagine paese non portano clic.
- Fonte: `docs/seo/analisi/2026-12-07-analisi-argomenti-e-parole-chiave.md` (commit 08fb642, branch SEO).

## Chi fa cosa (consegna entro venerdì 11/12 sera, il Direttore sintetizza lunedì 14/12)
| Chi | Compito | Dove scrive |
|---|---|---|
| SEO | Keyword master e mappa parole chiave; percorso dal lavoro al contatto (CRO) con i dati; pagine con impressioni e senza clic; piano per le pagine paese (stop di un mese, ottimizzare, regola di ripartenza) | `docs/seo/` |
| Performance | Core Web Vitals e PageSpeed mobile delle pagine più viste (home, /clienti, /casi-studio, 3 schede cliente, 3 pagine città, /contatti) + accessibilità del modulo | `docs/performance/` |
| Competitor | I primi 3 per «agenzia di comunicazione taranto», «gestione social taranto», «social media manager taranto»: cosa hanno più di noi (recensioni Scheda Google, pagine, prove, contatti) | suo resoconto ≤15 righe |
| Analista (sola lettura) | Modulo, chatbot e WhatsApp funzionano da mobile? Gli eventi GA4 partono davvero (con consenso)? Errori, pagine rotte? | sua segnalazione |
| Sito Inlab | Link rotti/404, dati strutturati, link interni verso /contatti da schede cliente e /clienti, verifica tecnica degli eventi GA4; proposte, non modifiche, finché il Direttore non valuta | messaggio al Direttore |
| Blog | Articoli che portano a una scheda cliente e a un contatto, sugli argomenti che attirano (dati SEO) | suo piano |
| Nicola | In GA4 segnare come evento chiave SOLO `generate_lead` (non `social_click`: conta anche i link dei clienti, vedi resoconto 07/12); togliere in GA4 la spunta sulle modifiche di pagina in base alla cronologia (page_view doppio); richieste di indicizzazione a mano | — |

## Regole per tutti
- Ogni compito: **misura prima, obiettivo, data di ricontrollo**. Dati, non opinioni.
- La home non si tocca. Nessun prezzo. Nessuna promessa di tempi in mesi.
- Modifiche al codice solo come «Richieste per lo sviluppo»; le applica Sito Inlab dopo il mio via.
- Crediti: risposta breve, dettagli nel file.
