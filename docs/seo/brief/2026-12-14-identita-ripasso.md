# Identità: ripasso dopo la PR #157 (14/12/2026)

**Controllo fatto:** tutte le 287 pagine della sitemap, online il 14/12, dopo la pubblicazione della PR #157. Ho cercato nel testo visibile "agenzia" riferita a InLab, fondatori, soci, team e dipendenti. Ho escluso title, description, URL, H1 e testi dei link, che per decisione di Nicola non cambiano.

**Esito:** la dicitura legale e le frasi "studio creativo" sono online. Restano **6 frasi** in cui InLab si presenta come agenzia o come "team". Non sono un problema:
- "agenzia" usato in generale negli articoli del blog (per esempio "come scegliere un'agenzia");
- "team" riferito ai clienti ("il titolare e il suo team");
- la FAQ di Ferrara ("Siamo uno studio di comunicazione e marketing").

## Richieste per lo sviluppo

Solo testo del contenuto. Title, H1, URL e link restano invariati.

| # | File e riga | Oggi | Proposta |
|---|---|---|---|
| R1 | `src/data/cities.ts:162` (Palagianello, faq3, domanda) | "Perché scegliere un'agenzia vicina a Palagianello?" | "Perché scegliere uno studio vicino a Palagianello?" |
| R2 | `src/data/cities.ts:99` (Taranto, intro) | "…con un'agenzia a meno di un'ora, a Castellaneta." | "…con uno studio creativo a meno di un'ora, a Castellaneta." |
| R3 | `src/data/cities.ts:87` (Taranto, sezione.titolo: titolo di sezione) | "Perché un'agenzia di Castellaneta per Taranto" | "Perché uno studio di Castellaneta per Taranto" |
| R4 | `src/data/cities.ts:87` (Taranto, sezione.testo, fine) | "…vuol dire avere un'agenzia vicina, con costi e tempi da agenzia locale." | "…vuol dire avere chi crea i tuoi contenuti a pochi chilometri, con costi e tempi da professionisti locali." |
| R5 | `src/data/cities.ts:111` (Castellaneta, testo sede) | "…vuol dire avere l'agenzia a pochi passi:" | "…vuol dire avere lo studio a pochi passi:" |
| R6 | `src/sections/ServicesOrbScroll.tsx:108` e `:122` (home) | "Tutti i servizi, un solo team." | "Tutti i servizi, un solo studio." |

**Note:**
- **R6 è sulla home.** Cambia una sola parola (team → studio, due lettere in più) e la grafica non cambia, ma per la regola sul design serve l'**OK di Nicola** prima di applicarla. La passo al Direttore.
- R1–R5 sono parole all'interno di frasi che esistono già. Nella pagina di Taranto la parola "agenzia" resta nel title, nell'H1 e nella description, quindi la parola chiave resta presente.
- **Controllo tecnico:** solo testo in `cities.ts` e in un componente. Non cambiano sitemap, canonical o dati strutturati. Le date `lastmod` delle 3 pagine si aggiornano: è corretto, perché il contenuto cambia.

**Ricontrollo:** dopo la pubblicazione rifaccio lo stesso controllo su tutte le pagine. Obiettivo: 0 frasi in cui InLab si presenta come agenzia o team.

## Decisione di Nicola (15/12)

Nicola ha risposto "sì, vai con tutto": **R6 approvata**. Sito Inlab può applicare "Tutti i servizi, un solo studio." in `src/sections/ServicesOrbScroll.tsx:108` e `:122`. Resta il controllo tecnico: la riga deve andare a capo come oggi, su computer e su telefono.
