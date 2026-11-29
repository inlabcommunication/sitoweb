# Casi studio da file («Importa caso da file»)

Un caso studio si può preparare in un file JSON (formato `inlab-caso-v1`) e importare dalla dashboard: entra nell'editor come **bozza**. Va online solo con il solito **Salva**. Le foto e i video si indicano con `media:nome-file` (senza estensione) e la dashboard li cerca per nome nella Libreria media.

## Pala Padel: istruzioni per Nicola (5 passi)
1. Dashboard → **Archivio Media**: carica le 9 schermate (cartella `screenshot/`) e il video (`video/palapadel-video-navigazione-mobile.mp4`) di `docs/direzione/palapadel/`. **Non cambiare il nome dei file.**
2. Dashboard → **Editor** → Non solo contenuti → **Importa caso da file** → scegli `docs/sviluppo/casi/palapadel-club.json`.
3. Controlla l'anteprima: tutte le righe con ✔. Se c'è una ✘, carica quel file nella libreria e ripeti. Poi premi **Aggiungi come bozza**.
4. Apri il caso «PalaPadel Club» e controlla i testi. L'ultimo blocco, le 6 funzioni, è facoltativo: se non lo vuoi, eliminalo con il cestino. Poi premi **Salva**.
5. Spunta **Pubblica** e salva di nuovo **solo dopo il via del Direttore**.

Logo e scheda cliente (facoltativi): dal caso, «Crea scheda cliente da questo caso» (va in Collaborazioni su misura, in bozza); il logo si sceglie lì dalla libreria (`loghi/palapadel-club-logo-su-sfondo-crema.png`).

## Regole del file (controllate al momento dell'importazione)
- `id`: solo minuscole, numeri e trattini; non deve esistere già.
- Servono `client`, `title` e almeno un blocco. Tipi di blocco ammessi: text, timeline, checklist, steps, website, stats, reels, gallery, quote. Il blocco presentazione (file privato) non si importa.
- Link (`hero.ctaUrl`, `url` del blocco sito web): solo https.
- Il caso entra sempre in bozza, senza città; i campi non previsti vengono ignorati.
- Se qualcosa non va, la dashboard mostra l'errore e non aggiunge nulla.
