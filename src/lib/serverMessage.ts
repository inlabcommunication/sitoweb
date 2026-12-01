// M1 (audit 01/12): quando /api/lead risponde con un errore, il sito mostra il messaggio scritto dal server
// (campo «message»), non un testo fisso legato al codice HTTP. Così il tetto giornaliero pieno o il database
// fermo mostrano email e telefono invece di «riprova tra un'ora». Se il messaggio manca si usa il testo di
// riserva, che dà sempre i contatti. React mostra il testo come testo semplice, mai come HTML.
export const CONTACTS = 'scrivici a inlab.communication@gmail.com o chiama il +39 329 565 4319';

export async function serverMessage(r: Response, fallback: string): Promise<string> {
  try {
    const d = await r.clone().json();
    const m = typeof d?.message === 'string' ? d.message.trim() : '';
    if (m && m.length <= 400) return m;
  } catch { /* risposta senza JSON: testo di riserva */ }
  return fallback;
}
