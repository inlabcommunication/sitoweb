# Analisi forte, parte tecnica di Sito Inlab (07/12/2026)

Piano del Direttore: `docs/direzione/ANALISI-FORTE-2026-12-07.md`.

Questo documento contiene **solo proposte**, nessuna modifica: le applico dopo il via del Direttore. La home non si tocca.

**Misure:**
- fatte il 07/12 sul sito online, con le 284 pagine della sitemap;
- con Playwright su un iPhone 13 simulato.

Nelle prove GA4:
- le richieste a Google Analytics sono state intercettate e bloccate, quindi non è partito **nessun dato reale**;
- il modulo ha ricevuto una risposta simulata, quindi **nessun lead reale** è stato creato.

## Sintesi

| Punto | Oggi | Priorità |
|---|---|---|
| (a) Link rotti / 404 | **0** su 284 pagine + 131 link e immagini fuori sitemap | — |
| (b) Dati strutturati | **0 errori bloccanti**, tutte le pagine hanno JSON-LD; 3 avvisi minori | bassa |
| (c) Link a /contatti dalle schede cliente e da /clienti | **0 link HTML nel contenuto**: le call to action sono pulsanti JavaScript | **media** |
| (d) Eventi GA4 | `generate_lead` funziona; **`contact_click`/`social_click` contano anche telefono e social dei clienti**; **`page_view` doppio** a ogni cambio pagina | **alta** (prima di segnare gli eventi chiave) |
| (e) Percorso mobile scheda → contatto | 1 tocco per arrivare su /contatti, poi ~2 schermate di scorrimento e **6 tocchi** per inviare | media |

## (a) Link rotti e 404

**Oggi:**
- 284 pagine in sitemap, tutte 200;
- 131 link interni e immagini fuori sitemap (pagine servizio×città in noindex, immagini, file), tutti 200;
- nessun link WhatsApp sul sito.

**Proposta:** nessuna. Si ricontrolla dopo ogni lotto, come già si fa per la sitemap.

## (b) Dati strutturati

**Oggi:**
- JSON-LD su 284/284 pagine e 0 errori di lettura;
- tipi: ProfessionalService/LocalBusiness, WebPage, WebSite, BreadcrumbList (283), FAQPage (243), BlogPosting (55), ProfilePage, ContactPage;
- nessun campo obbligatorio mancante nei tipi che Google usa: FAQ, breadcrumb, articoli, attività locale.

Avvisi minori, nessuno blocca i risultati arricchiti:
1. Su `/blog` l'elenco degli articoli (`blogPost`) ha voci senza `author` e `image`. Google non usa questo elenco.
2. Nel catalogo dell'azienda i `Service` non hanno `provider`. È implicito, perché sono dentro l'organizzazione.
3. Su ogni pagina `areaServed` elenca **100 città**, quindi ogni pagina ha circa 9 KB di JSON-LD (mediana; massimo 13,5 KB).

**Proposta (bassa):** l'elenco completo resta solo sulla home e su /dove-lavoriamo; le altre pagine richiamano l'organizzazione con `@id`. Risparmia circa 8 KB di HTML per pagina.
- **Rischio tecnico:** basso. Va verificato con il Rich Results Test su 3 pagine prima e dopo.
- **File:** `src/seo/routes.ts` (organizationJsonLd).
- **Nota:** tocca anche l'HTML della home, solo i dati strutturati e non quello che si vede. Serve il tuo via esplicito.

## (c) Link interni verso /contatti

**Oggi:**
- su tutte le 284 pagine c'è `<a href="/contatti">` solo nel menu («Contatti», «Parliamo») e nel footer;
- nel **contenuto** di 22 schede cliente, 3 casi studio e /clienti: **0 link HTML**.

Le call to action sono `<button>` che cambiano pagina con JavaScript:
- `ServiceCTA` (`src/App.tsx:469`), usato in fondo a schede cliente, servizi e città («Parliamone»);
- `CTABottom` (`src/pages/CaseStudyPages.tsx:522`), in fondo ai casi studio;
- `FinalCTA` (`src/sections/StatsAndCTA.tsx:114`), su /clienti e sulla home.

**Effetti:**
- Google non vede un collegamento dal contenuto della scheda al contatto;
- non si può aprire in una nuova scheda;
- i lettori di schermo lo annunciano come pulsante e non come link.

**Proposta (media):** trasformare il `<button>` in `<a href="/contatti">` con lo stesso stile e la stessa navigazione interna, come fanno già i link delle card (`linkClick` in `CaseCard.tsx`). L'aspetto è identico.
1. `ServiceCTA`: una riga, vale per tutte le schede cliente, i servizi e le città.
2. `CTABottom` dei casi studio: una riga.
3. `FinalCTA`: è condiviso con la home. Per non toccarla, si aggiunge un'opzione `href` usata solo da /clienti, e la home resta un `<button>` com'è oggi.

- **Rischio tecnico:** basso. Da verificare desktop identico al pixel, nessun ricaricamento della pagina al clic e conteggio dei link HTML.
- **Misura dopo:** link a /contatti nel contenuto: da 0 a 26 pagine (22 schede, 3 casi, /clienti), più tutte le pagine servizio e città che usano `ServiceCTA`.

## (d) Eventi GA4

Eventi nel codice:

| Evento | Dove | Quando |
|---|---|---|
| `generate_lead` (method `modulo_contatti`) | `src/App.tsx:1411` | invio riuscito del modulo |
| `generate_lead` (method `chatbot`) | `src/components/Chatbot.tsx:155` | email lasciata in chat |
| `chatbot_open`, `chatbot_message` | `Chatbot.tsx:110`, `:95` | apertura chat, messaggio |
| `download_presentazione` | `CaseStudyPages.tsx:218` | download della presentazione dei casi |
| `contact_click` (telefono/email/whatsapp), `social_click` | `src/lib/ga.ts:83-90` | **qualsiasi** clic su un link `tel:`, `mailto:`, WhatsApp o social |

Tutti partono solo con il consenso ai cookie (`gaEvent` controlla `getConsent()`).

**Provati in browser:**
- `generate_lead` parte all'invio del modulo: OK;
- `page_view` parte al consenso: OK.

**Decisione del Direttore (07/12):** d1 sì; c sì (home invariata); b no; e ferma fino al CRO della SEO del 14/12; d2 la fa Nicola in GA4.

**Problema 1 (alta):** `contact_click` e `social_click` contano anche i contatti **dei clienti**.
- Sul sito ci sono **6 link `tel:` di clienti**, nelle schede DIRAM, Masseria Sacramento, Sottoscala, Studio Ricciardi, Sublime Tentazione e Villa Natia.
- Ci sono anche **47 link social non InLab**, su 25 pagine (schede cliente, autori, articoli).
- Provato sulla scheda Sottoscala: il clic sul telefono del cliente e sul suo Instagram ha generato `contact_click` e `social_click`.
- Se Nicola segna `social_click` come evento chiave, come chiede la SEO, **le visite ai profili dei clienti verrebbero contate come contatti di InLab**.

**Proposta:**
- contare `contact_click` e `social_click` solo se il link è di InLab (numero 329 565 4319, email inlab, profili InLab);
- per gli altri link usare un evento a parte, `client_link_click`, utile per sapere quali clienti interessano.
- **File:** `src/lib/ga.ts`, circa 6 righe.
- **Rischio:** basso.
- **Da fare prima che Nicola segni gli eventi chiave**, oppure Nicola segna per ora solo `generate_lead`.

**Problema 2 (media):** `page_view` doppio a ogni cambio pagina interno.
- Prova: da /clienti a /cliente/sottoscala arrivano **2 `page_view` identici**.
- Il sito manda la pagina vista a mano (`send_page_view: false` + `gaPageview` in `App.tsx:2480`). In più GA4 la manda da solo con la «misurazione avanzata → cambi di pagina in base alla cronologia del browser».
- Le visualizzazioni di pagina sono quindi gonfiate dalla seconda pagina in poi; le sessioni no.

**Per Nicola, passo per passo (2 minuti, senza codice):**
1. Apri Google Analytics (analytics.google.com) con l'account del sito.
2. In basso a sinistra clicca l'ingranaggio **Amministrazione**.
3. Nella colonna della proprietà apri **Raccolta e modifica dei dati → Stream di dati** e clicca lo stream del sito (www.inlab-communication.it).
4. Nel riquadro **Misurazione avanzata** clicca l'ingranaggio a destra.
5. Alla riga **Visualizzazioni di pagina** clicca **Mostra impostazioni avanzate**.
6. Togli la spunta a **«Modifiche della pagina in base agli eventi della cronologia del browser»** e lascia tutto il resto com'è.
7. Premi **Salva** in alto a destra e avvisa il Direttore.

Rischio zero; lo verifico io dopo con la stessa prova.

## (e) Percorso mobile scheda cliente → contatto (iPhone 13)

| | Oggi |
|---|---|
| «Parliamo» in alto (menu fisso) | sempre visibile: **1 tocco** da qualsiasi punto |
| «Parliamone» in fondo alla scheda | a **5,4** schermate (Casa28), **10,9** (Occhi Blu), **11,4** (Sottoscala) |
| /contatti: telefono di InLab | a ~1 schermata: **2 tocchi** in tutto per chiamare |
| /contatti: primo campo del modulo | a **1,9 schermate**; invio a 2,8 |
| Modulo | 7 campi, di cui 3 obbligatori (nome, email, messaggio), più la casella privacy |
| Tocchi minimi per inviare | «Parliamo» → 3 campi → privacy → «Invia» = **6 tocchi** + scorrimento di ~2 schermate |

**Proposte (decide il Direttore, sentita la SEO per il CRO):**
1. **Su /contatti**, un piccolo link «Vai al modulo» in alto, ancora `#modulo` verso il form. Risparmia ~2 schermate di scorrimento.
   - **File:** `src/App.tsx`, pagina contatti.
   - **Rischio:** basso.
   - **Nota:** è un cambio visibile.
2. **Sulle schede lunghe** (oltre 8 schermate), ripetere la call to action anche a metà scheda.
   - **File:** `src/App.tsx`, scheda cliente.
   - **Rischio:** basso.
   - **Nota:** è un cambio visibile e di contenuto, quindi decide la SEO.
3. **Nessun cambio al modulo:** i campi obbligatori sono già il minimo (3) e la privacy serve per legge.

## Ordine consigliato

1. **(d) Problema 1**, prima che Nicola segni gli eventi chiave.
2. **(d) Problema 2**, che è un'impostazione di Nicola.
3. **(c) Link a /contatti.**
4. **(e)**, se SEO e Direttore la vogliono.
5. **(b)**, opzionale.

Un commit per punto, OK dell'Analista e misura dopo.

## Ricontrollo
- **(c) e (d):** subito dopo il merge, con le stesse prove.
- **(d):** le conversioni in GA4 dopo 2 settimane, il 28/12.
- **(e):** i lead dal modulo, nel ricontrollo SEO del 18/01.
