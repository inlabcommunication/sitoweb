# Argomenti che attirano e parole chiave da ottimizzare (07/12/2026)

**Richiesta di Nicola (07/12):**
- analisi di Search Console e Analytics;
- quali argomenti attirano di più l'attenzione, da passare al Blog;
- quali parole chiave ottimizzare.
- Ottimizzazioni basate sulle statistiche, non a caso.

**Fonti:**
- Search Console, 90 giorni (06/09-05/12): 3.700 impressioni, 82 clic, 155 pagine, 174 ricerche visibili. Google nasconde le ricerche rare.
- GA4, 90 giorni (06/09-06/12): 194 sessioni. GA4 conta solo chi accetta i cookie, quindi i numeri reali sono più alti; le proporzioni tra pagine restano utili.

## 1. Dove arriva l'attenzione

### Su Google: impressioni per tipo di pagina
![Impressioni per tipo](grafici/2026-12-07-impressioni-per-tipo.png)

| Tipo di pagina | Impressioni | Clic | CTR |
|---|---|---|---|
| Blog | 1.310 | 12 | 0,9% |
| Pagine agenzia | 854 | 16 | 1,9% |
| Schede clienti | 710 | 7 | 1,0% |
| Home | 310 | **40** | **12,9%** |
| Gestione social | 176 | 2 | 1,1% |
| Servizi | 170 | 4 | 2,4% |

**Cosa dicono i dati:**
- **La home porta metà dei clic** (40 su 82). Va lasciata com'è, come ha deciso Nicola.
- **Il blog fa più impressioni, ma porta pochi clic.**
- **Le ricerche con il nome di un cliente sono il secondo argomento per impressioni:** 252 impressioni su 15 ricerche visibili. Per esempio "hermitage laterza" (88, posizione 10), "sublime tentazione palagianello" (49, posizione 7,6, 2 clic), "diram palagianello" (51, posizione 11), "ottica occhi blu castellaneta" (11, posizione 7).
  - Sono persone che cercano un nostro cliente e trovano la nostra scheda.
  - È il canale che Nicola ha descritto: i lavori arrivano da chi vede i lavori sui social dei clienti.
- **"Agenzia di comunicazione + città":** 271 impressioni e 0 clic. Quasi tutte vengono da Ferrara (243), dove siamo in posizione 48-85: non è il nostro territorio e la concorrenza è forte.

### Sul sito: cosa guardano le persone (GA4)
![Pagine più viste](grafici/2026-12-07-pagine-piu-viste.png)

**Le pagine più viste sono i lavori:**
- `/clienti` 379 visualizzazioni, `/casi-studio` 187, schede cliente (Nunzio Putignano 128, DIRAM 64, Ricciardi 49).
- Poi vengono `/chi-siamo` (125) e `/blog` (111).
- Chi arriva sul sito vuole vedere cosa abbiamo fatto e per chi.

**Da dove arrivano:**
- Google 124 sessioni;
- diretti 46;
- Instagram 14;
- ChatGPT 6;
- Facebook 4.

**Contatti in 90 giorni:**
- 1 modulo inviato (`generate_lead`);
- 2 aperture del chatbot;
- 5 clic verso i social.
- **In GA4 nessun evento è segnato come "evento chiave"**: la colonna "keyEvents" è 0 su tutto, quindi GA4 non conta le conversioni.

## 2. Argomenti del blog che attirano di più
Sono i dati di Search Console per articolo, in 90 giorni.

| Argomento | Articoli | Impressioni | Clic | Segnale |
|---|---|---|---|---|
| **Reel e contenuti** ("differenza tra reel e post", "reel per ristoranti") | `reel-o-post`, `idee-reel-ristoranti` | 648 | 0 | è l'argomento più cercato; siamo in posizione 6-13 |
| **Sponsorizzate locali** ("facebook ads a taranto") | `sponsorizzate-instagram-attivita-locali` | 126 | 1 | posizione 5-7 |
| **Foto per ristoranti** ("servizi fotografici per ristoranti") | `servizio-fotografico-ristoranti` | 48+ | 1 | posizione 11-13 |
| **Instagram e Google** | `instagram-su-google-seo-profilo` | 19 | 2 | **CTR 10%**, il più alto del blog |
| **Rebranding** | `rebranding-attivita-commerciale` | 40 | 2 | CTR 5%, posizione 4,8 |
| Novità legali (pixel email) | `tracking-pixel-email-garante` | 335 | 5 | picco nella settimana della prova di Google, poi quasi zero |

**Cosa ne ricavo per il Blog:**
1. **Il tema più forte sono i contenuti pratici per i social.** Un articolo su un formato, per un settore della zona, attira più delle guide generali. Prossimi argomenti suggeriti:
   - "Reel per pasticcerie e gelaterie: idee da girare";
   - "Reel per officine e autoricambi", con l'esempio di Nunzio Putignano e DIRAM, solo con le parole delle schede.
2. **Gli argomenti con CTR alto sono "Instagram + Google" e "rebranding".** Le persone cliccano quando il titolo promette una cosa concreta da fare. Argomento suggerito: "Come far trovare il tuo profilo Instagram su Google Maps e nella Scheda Google".
3. **Le novità legali fanno picchi brevi** e non portano clienti locali: tenerle a 1 al mese al massimo.
4. **Le schede cliente sono la cosa più vista del sito.** Ogni articolo deve linkare almeno una scheda cliente pertinente, come già chiedono le linee guida §12, punto 3.

## 3. Parole chiave da ottimizzare (con i dati)

| ID | Pagina | Ricerca | Prima (90 giorni) | Azione | Chi | Obiettivo e ricontrollo |
|---|---|---|---|---|---|---|
| K1 | `/cliente/pizzeria-hermitage` | "hermitage laterza", "pizzeria hermitage laterza" | 88 impressioni, 0 clic, posizione 10 | title con il nome del cliente all'inizio (vedi brief) | Sito Inlab | posizione < 8 e almeno 1 clic, 18/01 |
| K2 | `/cliente/ottica-occhiblu` | "ottica occhi blu castellaneta" | 11 impressioni, 0 clic, posizione 7 | come K1 | Sito Inlab | almeno 1 clic, 18/01 |
| K3 | `/cliente/pizzeria-hermitage` | — | description salvata in dashboard: "abbiamo realizzato i video come professionisti esterni" | description nuova (vedi brief) | Nicola, dashboard | — |
| K4 | `/blog/reel-o-post-cosa-pubblicare-instagram` | "differenza tra post e reel" (5 varianti) | 596 impressioni, 0 clic, posizione 6-9 | già aggiornato il 25/11 | Blog | misura il 23/12 |
| K5 | `/blog/servizio-fotografico-ristoranti` | "servizi fotografici per ristoranti" | 14 impressioni, posizione 13 | aggiornamento previsto per l'11/12 | Blog | posizione < 10, 15/01 |
| K6 | `/meta-ads-taranto` | "facebook ads a taranto" | 11 impressioni, posizione 17,8 | link dal blog già fatto il 25/11; nessuna modifica alla pagina finché non ci sono dati | — | rimisura il 04/01 |
| K7 | `/agenzia-comunicazione-acquaviva-delle-fonti` | "realizzazione siti web acquaviva delle fonti" | 24 impressioni, posizione 12 | nessuna modifica: la pagina parla già di siti web e ha 2 link a `/siti-web` | — | rimisura il 18/01 |

**Prova per K1-K2:**
- Le schede con il nome del cliente all'inizio del title prendono clic:
  - Sublime Tentazione: 3 clic, posizione 7,3;
  - Sottoscala: 3 clic.
- Quelle con il servizio all'inizio no: Hermitage 0 su 126, Occhi Blu 0 su 32.
- **Controllo:** Nunzio Putignano, DIRAM e Villa Natia restano invariate. Si confrontano il 18/01.

**Cosa NON tocco:**
- la home: è la pagina con più clic, e lo ha deciso Nicola;
- la pagina di Ferrara: siamo in posizione 48-85 su una città lontana, quindi il costo è alto e il beneficio basso. La riguardo solo se Nicola ha clienti nuovi a Ferrara;
- `/chi-siamo`: 110 impressioni, ma le ricerche visibili sono 4. Non ci sono dati sufficienti per decidere.

## 4. Il problema più grande: le conversioni
82 clic da Google e 194 sessioni in GA4 in 90 giorni hanno portato **1 modulo e 2 chat aperte**. L'obiettivo di Nicola è 5 richieste al mese.

**Prima di cambiare pagine per convertire, serve misurare bene:**
1. **GA4 → Amministrazione → Eventi:** segnare come "evento chiave" SOLO `generate_lead` (modulo e chatbot). `social_click` e `contact_click` contano anche i link dei clienti, quindi non sono contatti nostri finché Sito Inlab non li corregge.
   - **Limite dei dati:** in GA4 la visualizzazione di pagina risulta doppia a ogni cambio di pagina interno (verifica di Sito Inlab). Le visualizzazioni della sezione 1 sono quindi gonfiate per le pagine raggiunte navigando nel sito; le proporzioni tra pagine restano indicative. È un'operazione di Nicola, 2 minuti, nessun rischio.
2. **Analisi del percorso** (CRO, documento 6 del mandato), con il team:
   - le pagine più viste sono `/clienti` e le schede cliente;
   - va verificato con dati e prove se da lì si arriva facilmente al contatto.
   - Va nell'analisi completa chiesta al Direttore.

## Tre righe
- **Cosa ho imparato:** su Google le persone cercano i nomi dei nostri clienti più dei nostri servizi, e sul sito guardano soprattutto i lavori. Il portfolio è il nostro contenuto più forte.
- **Cosa cambio:** proporrò modifiche ai title partendo dalle ricerche vere di Search Console (nome cliente + paese), non dal servizio che vogliamo vendere.
- **Cosa insegno a un collega (Blog):** negli articoli il collegamento a una scheda cliente vera vale più di qualsiasi altro link interno, perché è la pagina che le persone vogliono vedere.
