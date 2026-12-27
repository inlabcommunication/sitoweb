# Keyword Master InLab — 14/12/2026

> **Correzione del 27/12 (dal Direttore):** l'unico `generate_lead` dei 90 giorni era una **prova del 01/10**, non una richiesta vera. Le richieste vere salvate fino al 03/11 sono **0**. Dove questo documento dice "1 lead", la base giusta è **0 lead veri**.

Documento n. 2 del mandato. Aggiorna la ricerca del 26/10 (`keyword/2026-10-26-ricerca-keyword.md`) con i dati reali di 90 giorni.

**Fonti:**
- Search Console, 14/09–12/12/2026: 4.585 impressioni, 93 clic, 207 ricerche visibili;
- GA4, 14/09–13/12;
- SerpApi, 14/12.

**Limiti, da leggere prima dei numeri:**
- Search Console mostra il testo solo di una parte delle ricerche: 1.252 impressioni su 4.585, cioè il 27%. Le altre sono ricerche rare che Google nasconde per privacy. I gruppi qui sotto sono quindi un campione, non il totale.
- Non abbiamo volumi di ricerca, né Keyword Planner né SEOZoom. La priorità si basa su intento, posizione e valore per il business.
- In GA4 i lead sono pochissimi: **1 `generate_lead` in 90 giorni**, da /contatti. Non si può ancora dire quale parola chiave porta clienti. Lo si potrà dire solo con più lead e con `generate_lead` segnato come evento chiave (oggi gli eventi chiave sono 0).

![Gruppi di ricerche](../analisi/grafici/2026-12-14-keyword-gruppi.png)

## 1. Mappa: gruppo → pagina → dato → azione

| Gruppo | Ricerche reali (esempi) | Pagina che deve uscire | Dati 90 gg (imp / clic / pos.) | Valore per il business | Stato e azione |
|---|---|---|---|---|---|
| **A. Agenzia / marketing + paese** | agenzia marketing polignano a mare, agenzia comunicazione polignano, agenzia di comunicazione bari | `/agenzia-comunicazione-{paese}` | 92 / 0 / 27,5 | **Alto**: è la ricerca di chi vuole un fornitore | Il gruppo più importante e il più debole. Niente pagine nuove (stop fino al 07/01). Leve: scheda Google, indicizzazione manuale delle pagine principali, T4 sui title |
| **B. Siti web + paese** | realizzazione siti web acquaviva delle fonti (25 imp, pos. 12,8), siti web cisternino, realizzazione siti web porto cesareo (pos. 6,5), trani | pagina agenzia del paese | 52 / 0 / 19,5 | Alto | Il test T4 punta proprio qui (Acquaviva, Cisternino, Trani). Ricontrollo il 18/01 |
| **C. Social e Meta Ads + paese** | facebook ads a taranto (pos. 17,8), gestione social copertino (pos. 1,5–2), social media marketing a gioia del colle (pos. 61) | `/meta-ads-taranto`, `/gestione-social-{paese}` | 35 / 0 / 21,1 | Alto | Copertino è già in cima ma ha pochissime ricerche. Taranto e Gioia del Colle sono lontane |
| **D. Nomi e categorie dei clienti** | hermitage laterza (121, pos. 10), sublime tentazione (66, pos. 5,1), diram palagianello (37, pos. 11), paresteta ginosa (36, pos. 9,8), pasticceria palagianello (35, pos. 7,7), ottica occhi blu castellaneta (16, pos. 7,3) | schede `/cliente/…` e `/casi-studio/…` | 496 / 4 / 11,5 | **Medio**: non portano clienti direttamente, ma fanno vedere i lavori a chi cerca il negozio e danno fiducia | Il gruppo con più impressioni. K1 (Hermitage) e K2 (Occhi Blu) sono online e Google li ha riletti il 10–12/12: ricontrollo il 18/01 |
| **E. Reel, post, foto (blog)** | differenza tra post e reel (oltre 50 imp in 5 varianti, pos. 5–9), servizi fotografici per ristoranti (22, pos. 12,7), reel per ristoranti (14, pos. 12,9) | articoli del blog | 151 / 0 / 11,9 | Basso-medio: informativo, utile per farsi conoscere | Vedi §3: non inseguire "differenza post reel" |
| **F. Brand e persone** | lab communication, ilaria gemma, inlab | home, `/chi-siamo`, `/autori/…` | 17 / 1 / 18,2 | Alto (chi cerca InLab per nome è già interessato) | "lab communication" porta alla home in posizione 34–38: la scheda Google con il nome giusto aiuta. La home prende 44 dei 93 clic totali |
| **G. Ferrara (fuori zona)** | studio di comunicazione ferrara (88), agenzia di comunicazione ferrara, marketing ferrara | `/agenzia-comunicazione-ferrara` | 303 / 0 / 69,7 | Basso: è fuori dal territorio | Nessuna azione. La pagina esiste per il cliente Pasticceria Naturale: si tiene, ma non si lavora |
| **H. Altro informativo** | digital marketing, costo meta one, dentista palagiano… | varie | 106 / 1 / 28,3 | Basso | Nessuna azione |

## 2. Doppioni: due pagine sulla stessa ricerca

| Ricerca | Pagine che escono | Lettura | Proposta |
|---|---|---|---|
| paresteta ginosa (37 imp) | `/agenzia-comunicazione-ginosa` (36, pos. 9,8); il caso studio `/casi-studio/paresteta` non esce | Chi cerca il cliente finisce sulla pagina del paese, non sul lavoro fatto | **K3 (opzione)**: mettere il nome con il paese all'inizio del title del caso studio: "Paresteta Ginosa: dal rebranding all'inaugurazione \| InLab". Stesso metodo di K1 e K2. **Decidono Direttore e Nicola**, perché il 13/12 Nicola ha chiesto di non cambiare i title. Quella decisione riguardava le pagine "agenzia"; questa è una scheda di un lavoro |
| gestione social copertino | agenzia-copertino (pos. 2), gestione-social-copertino (pos. 1,5) | Due pagine nostre in cima: va bene | Nessuna |
| facebook ads a taranto | /meta-ads-taranto (17,8), /meta-ads (58) | È giusto che esca la pagina della città | Nessuna |
| realizzazione siti web acquaviva | agenzia-acquaviva (12,8), /siti-web (42) | Coperto da T4 | Nessuna |

## 3. Cosa NON inseguire (dati alla mano)

- **"differenza tra post e reel"**. L'articolo ha avuto 639 impressioni dal 27/10 al 12/12 in posizione 7,7, con **0 clic**, anche dopo l'aggiornamento del 25/11.
  - Su Google, il 14/12, sopra i risultati ci sono la risposta AI (AI Overview), i video e le domande correlate: la risposta si legge senza cliccare.
  - È una ricerca informativa, lontana da chi compra. Non serve un altro articolo sul tema.
- **Ferrara.** Posizione 70, fuori zona.
- **Dentista / ortodonzia Palagiano.** Sono ricerche dei pazienti del cliente (Studio Ricciardi), non di chi cerca InLab.

## 4. Priorità (dal valore per il business, non dalle impressioni)

| # | Azione | Chi | Misura oggi | Obiettivo | Ricontrollo |
|---|---|---|---|---|---|
| 1 | Scheda Google: risposte alle recensioni, nuove recensioni, nome "InLab Communication", verifica | Nicola (brief `brief/2026-12-14-scheda-google-azioni.md`) | 10 recensioni, 0 risposte; 2ª nella mappa per "agenzia di comunicazione castellaneta" | 10/10 risposte; 20 recensioni; mantenere o migliorare la posizione nella mappa | 21/12 e 18/01 |
| 2 | Indicizzazione manuale di Castellaneta, /contatti, Massafra, gestione-social-taranto e delle 5 pagine T1 | Nicola | Castellaneta riletta da Google l'ultima volta il 03/10 | Riletta entro il 21/12 | 21/12 |
| 3 | Gruppo A: lettura di T4 e T2 | SEO | Castellaneta: 44 imp, 0 clic, pos. 6,7 (90 gg) | Almeno 1 clic al mese dalle pagine agenzia principali | 18/01 |
| 4 | Gruppo D: K1, K2 e, se approvato, K3 Paresteta | SEO → Sito Inlab | Hermitage 121 imp, 0 clic, pos. 10; Paresteta 37 imp sulla pagina sbagliata | Hermitage in posizione ≤ 7 con almeno 1 clic; Paresteta sul caso studio | 18/01 |
| 5 | Pagine principali con un vero link a /contatti (fatto con la PR #153) e CRO | Vedi `analisi/2026-12-14-cro.md` | 1 lead in 90 giorni | Vedi CRO | 18/01 |

## 5. Regole per chi scrive (Blog e pagine)

- **Parole da usare** nel testo delle pagine paese: "social media manager a {paese}", "realizzazione siti web a {paese}", "foto e video per attività a {paese}". Sono le forme che la gente cerca davvero (§1 e ricerca del 26/10).
- "Agenzia di comunicazione" resta nel title, nella description, nell'H1 e nei link, come deciso da Nicola. Nel testo si spiega che InLab è uno studio creativo di due liberi professionisti (blocco G13).
- **Blog:** priorità agli articoli con intento vicino all'acquisto (quanto costa, come scegliere, settore + zona). Meno articoli "come si fa" generici: si leggono già nella risposta AI di Google.

## Tre righe

- **Imparato:** il 27% delle ricerche è visibile, e le ricerche più "commerciali" (gruppo A) hanno 0 clic in posizione 27. Il traffico viene da nomi dei clienti e dal blog, non da chi cerca un fornitore.
- **Cambio:** le priorità le ordino per valore per il business, non per impressioni. Prima la scheda Google e le pagine principali, poi il resto.
- **Insegno:** al Blog: un articolo in posizione 7 con 0 clic non è da riscrivere, se Google risponde da solo sopra i risultati. Conviene scrivere per chi sta per scegliere un fornitore.
