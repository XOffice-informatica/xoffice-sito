/* Avvolge una funzione Netlify: qualsiasi errore non gestito (per esempio una variabile
   d'ambiente mancante) finisce nei log con il nome della funzione, mentre al browser
   arriva solo un messaggio generico, senza percorsi o dettagli interni. */
const GENERIC_ERROR = 'Servizio non disponibile in questo momento. Riprova tra poco o contattaci.';

export function safeHandler(name, handler) {
  return async (req) => {
    try {
      return await handler(req);
    } catch (e) {
      console.error(`Errore nella funzione ${name}:`, e?.message ?? e);
      return Response.json({ error: GENERIC_ERROR }, { status: 500, headers: { 'Cache-Control': 'no-store' } });
    }
  };
}
