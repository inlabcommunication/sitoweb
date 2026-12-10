# Lezioni tecniche — Sito Inlab

Diario del Patto del team (24/11/2026). Si rilegge ogni settimana, prima di iniziare un lavoro nuovo.
Ogni voce: cosa è successo, la regola che ne viene.

## Misurare
- **Accorciare un elemento sopra la piega può peggiorare il LCP.** Accorciando l'hero, la sua immagine è diventata l'elemento LCP (Lighthouse mobile 93 → 83). Regola: Lighthouse prima/dopo su ogni modifica visibile sopra la piega.
- **Desktop e mobile si misurano separati.** La #137 doveva cambiare solo il mobile: si controllano le altezze a 360/390/412 e a 1280 px, e il desktop deve restare identico al pixel.
- **Le build locali senza Firestore non sono confrontabili.** Si builda con `VITE_FIREBASE_PROJECT_ID=sitoweb-b4a12`. Nel confronto delle pagine si tolgono gli `<script>`, perché l'ordine delle chiavi del JSON incorporato cambia tra una build e l'altra.
- **I dati strutturati vanno confrontati col testo visibile.** Ogni FAQPage si verifica in `dist/` con uno script: domande e risposte devono coincidere parola per parola con la pagina.

## Git e build
- **`src/data/blogCityLinks.generated.ts` viene rigenerato dalla build.** Va sempre ripristinato con `git checkout` e non va mai committato.
- **Un commit per punto**, così si può togliere un singolo punto (reset o revert) senza toccare gli altri. È servito sulla #137 (reels e desktop).
- **Un ok dell'Analista vale solo per lo SHA su cui è stato dato.** Prima del merge si confronta lo SHA dell'ok con l'head della PR.

## Prodotto
- **Niente cambi fuori richiesta.** Anche un miglioramento "ovvio" (reels, galleria, desktop) se non è stato chiesto si toglie.
- **I contenuti già pubblicati non si accendono da soli.** Un nuovo blocco su contenuti esistenti nasce spento (`published: false`) e lo accende Nicola dalla dashboard.
- **I popup su mobile vengono bloccati.** Un download non si apre con `window.open` dopo una chiamata asincrona: si mostra sempre un link da toccare.
- **I contatori pubblici sono una superficie di abuso.** Ogni scrittura su Firestore che chiunque può provocare va filtrata (solo i casi utili) e limitata (tetto per istanza o per giorno), perché il piano Spark ha 20k scritture al giorno.

## Sicurezza
- Le regole Firestore le pubblica Nicola a mano: prima va in produzione il client compatibile, poi si pubblicano le regole. Se l'ordine è invertito, le scritture si rompono.

## API (25/11)
- **Su Vercel `req.body` è letto la prima volta che lo si usa, e lancia un'eccezione se il JSON è malformato.** Va letto una volta sola dentro un `try` (`jsonBody()` in `api/_lib/security.ts`), altrimenti un JSON rotto diventa un 500.
- **I limiti per IP vanno pensati anche per IPv6:** una connessione ha un intero /64. La chiave del limite è `ipKey()`.
- **Le prove dei limiti si fanno sull'emulatore Firestore**, chiamando l'handler con richieste finte: si prova il caso «oltre il tetto» senza aspettare e senza toccare la produzione. Per simulare «database giù» basta una chiave di servizio non valida: `getAdminDb()` fallisce subito, invece di restare appeso.
- **Mai far dipendere la sicurezza da un dato scritto dal browser:** per esempio le battute «assistant» della chat, o un id di sessione prevedibile.
- **Una build senza `VITE_FIREBASE_API_KEY` toglie la dashboard dal bundle**, perché il codice admin risulta irraggiungibile. Per controllare l'admin in una build locale serve una chiave finta (lezione dell'Analista, 25/11).
- **Una copia di sicurezza non deve mai contenere segreti:** prima di metterci un documento di configurazione, si tolgono i campi con nomi tipo key, secret, token o password.

## Messaggi e stati di errore (01/12)
- **Il client non deve tradurre i codici HTTP in testi fissi.** Il messaggio per il visitatore lo scrive il server (`message`), e il client lo mostra così com'è. Un 429 può voler dire «hai fatto troppo tu» oppure «il sito è pieno oggi», e solo il server sa quale dei due. Lezione dal caso «tetto pieno» (M1): un messaggio sbagliato fa perdere lead veri.
- **Quando si controlla un percorso di errore, si legge anche cosa mostra il client**, non solo cosa risponde il server.
- **Uno stato salvato tra un deploy e l'altro non si sovrascrive mai con dati incompleti.** Se non si riesce a leggere lo stato precedente, è meglio fermare il deploy (il sito resta quello di prima) che ripartire da zero. Un 404 vero e un errore temporaneo vanno distinti.

## Link e date di modifica (07/12)
- **Un pulsante che porta a un'altra pagina va scritto come link `<a href>`, con `linkClick` per la navigazione interna.** Un `<button>` con `go()` funziona per il visitatore, ma Google non vede il collegamento, la pagina non si apre in una nuova scheda e il lettore di schermo lo annuncia come pulsante.
- **Prima di cambiare il markup di un blocco presente su molte pagine, si misura l'effetto su `<lastmod>`.** L'impronta legge tutto l'HTML del contenuto principale, quindi anche un cambio invisibile sposta la data di tutte quelle pagine. I blocchi comuni vanno segnati con `data-lastmod="ignore"` (vedi `lastmod.md`).
- **Il confronto «identico al pixel» va fatto anche sugli stili calcolati**, non solo sugli screenshot: uno sfondo animato produce differenze anche su elementi non toccati.
