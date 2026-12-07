# T4: title personalizzati sulle pagine agenzia, dalle ricerche vere (07/12/2026)

**Idea di Nicola e del Direttore (07/12):** personalizzare i title invece di ripetere "Agenzia di comunicazione {paese}" su tutte le pagine. "Agenzia di comunicazione" resta nel testo della pagina, soprattutto dove ci sono pochi concorrenti.

## I dati confermano l'idea
**Le ricerche viste sulle pagine agenzia dei paesi senza clienti** (Search Console, 90 giorni, impressioni per parola):

| Parola nella ricerca | Impressioni |
|---|---|
| "web" | 42 |
| "siti" | 39 |
| "marketing" | 29 |
| "agenzia" | 25 |
| "social" | 21 |
| "comunicazione" | 14 |

**Nei paesi piccoli la gente cerca il servizio**, per esempio "realizzazione siti web acquaviva delle fonti", "siti web cisternino", "agenzia marketing polignano a mare", "social media marketing a gioia del colle". La formula "agenzia di comunicazione" è cercata poco.

**Oggi i title sono tutti uguali:** quasi tutte le 98 pagine agenzia hanno "Agenzia di comunicazione e marketing a {paese} | InLab". Uno schema identico su tante pagine è anche uno dei segnali di "pagine in serie".

## Regola
- Il title di ogni pagina in test riprende **una ricerca vera** vista in Search Console per quella pagina.
- **"Agenzia di comunicazione" resta nell'H1 e nel testo**, che non cambiano.
- Solo le pagine con una ricerca vera entrano nel test; le altre restano come controllo. Niente title inventati.

## Richieste per lo sviluppo: Sito Inlab
**Cosa cambia:** solo il campo `title` in `src/data/cities.ts`, con l'override per paese già usato per Castellaneta. H1, testi, description e canonical restano uguali. Un commit solo, perché è un test.

| Pagina | Title oggi | Title nuovo | Ricerca vera (90 giorni) |
|---|---|---|---|
| `/agenzia-comunicazione-acquaviva-delle-fonti` | Agenzia di comunicazione ad Acquaviva delle Fonti \| InLab | **Realizzazione siti web ad Acquaviva delle Fonti \| InLab** | "realizzazione siti web acquaviva delle fonti": 24 impressioni, posizione 12 |
| `/agenzia-comunicazione-cisternino` | Agenzia di comunicazione e marketing a Cisternino \| InLab | **Siti web e social a Cisternino \| InLab** | "siti web cisternino": 7 impressioni, posizione 15,7 |
| `/agenzia-comunicazione-trani` | Agenzia di comunicazione e marketing a Trani \| InLab | **Realizzazione siti web e social a Trani \| InLab** | "realizzazione siti web trani": 5 impressioni, posizione 41 |
| `/agenzia-comunicazione-polignano-a-mare` | Agenzia comunicazione e marketing a Polignano a Mare \| InLab | **Agenzia di marketing a Polignano a Mare \| InLab** | "agenzia marketing polignano a mare": 9 impressioni, posizione 9,9 |
| `/agenzia-comunicazione-gioia-del-colle` | Agenzia comunicazione e marketing a Gioia del Colle \| InLab | **Social media marketing a Gioia del Colle \| InLab** | "social media marketing a gioia del colle": 13 impressioni, posizione 66 |
| `/agenzia-comunicazione-altamura` | Agenzia di comunicazione e marketing ad Altamura \| InLab | **Web marketing e social ad Altamura \| InLab** | "web marketing altamura": 2 impressioni, posizione 41 |

**Controllo tecnico:**
- title sotto i 60 caratteri;
- nessun title uguale ad altre pagine nostre;
- per Gioia del Colle, verificare che non faccia concorrenza a `/gestione-social-gioia-del-colle`, se esiste.

**Esclusa:** Copertino. Per "gestione social copertino" siamo già in posizione 1,5-2 con le pagine attuali: non si tocca.

**Gruppo di controllo, invariato:** le altre pagine agenzia senza clienti con impressioni, per esempio Martina Franca, Tricase, Bari e Castellana Grotte.

## Misura
| Cosa | Prima (90 giorni, al 05/12) | Obiettivo | Ricontrollo |
|---|---|---|---|
| Posizione sulla ricerca di ogni pagina test | vedi tabella | migliore in almeno 4 pagine su 6 | 18/01 |
| Impressioni delle 6 pagine test, 28 giorni | da misurare il giorno della pubblicazione | +50% rispetto al gruppo di controllo | 18/01 |

**Condizione:** il test conta solo dopo che Google ha riletto le pagine. Subito dopo la pubblicazione Nicola chiede l'indicizzazione delle 6 pagine.

**Se funziona:** si estende alle altre pagine, una per una, sempre partendo da una ricerca vera e mai da una formula uguale per tutte.
