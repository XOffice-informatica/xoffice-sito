/* Logica delle tre funzioni server. Stripe, catalogo e invio email vengono passati da fuori, così i test non richiedono account reali. */
import { priceCart, validateCustomer, buildSessionParams } from './order.mjs';
import { composeOrderEmails } from './order-email.mjs';

const MAX_BODY = 20_000;
const json = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export async function createCheckout(req, { stripe, catalog, baseUrl }) {
  if (req.method !== 'POST') return json({ error: 'Metodo non consentito.' }, 405);
  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ error: 'Richiesta troppo grande.' }, 413);
  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: 'Richiesta non valida.' }, 400); }

  const pricing = priceCart(body?.cart, catalog);
  if (pricing.error) return json({ error: pricing.error }, 400);
  const { customer, errors } = validateCustomer(body);
  if (errors.length) return json({ error: errors[0], errors }, 400);

  try {
    const session = await stripe.checkout.sessions.create(buildSessionParams(pricing, customer, baseUrl));
    return json({ url: session.url });
  } catch (e) {
    console.error('Creazione sessione Stripe non riuscita:', e.message);
    return json({ error: 'Il pagamento non è disponibile in questo momento. Riprova tra poco o contattaci.' }, 502);
  }
}

export async function orderStatus(req, { stripe }) {
  if (req.method !== 'GET') return json({ error: 'Metodo non consentito.' }, 405);
  const id = new URL(req.url).searchParams.get('session_id') || '';
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(id)) return json({ error: 'Ordine non trovato.' }, 404);
  try {
    const s = await stripe.checkout.sessions.retrieve(id);
    return json({
      paid: s.status === 'complete' && s.payment_status === 'paid',
      pending: s.status === 'complete' && s.payment_status === 'unpaid',
      firstName: s.metadata?.first_name || '',
      reference: s.id.slice(-10),
    });
  } catch (e) {
    console.error('Lettura ordine non riuscita:', e.message);
    return json({ error: 'Ordine non trovato.' }, 404);
  }
}

/* Risponde 500 se l'invio email fallisce: Stripe ritenta l'evento, quindi un ordine non va perso (al massimo l'email arriva due volte). */
export async function stripeWebhook(req, { stripe, webhookSecret, sendMail, emailTo, emailFrom }) {
  if (req.method !== 'POST') return json({ error: 'Metodo non consentito.' }, 405);
  let event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), req.headers.get('stripe-signature'), webhookSecret);
  } catch (e) {
    console.error('Firma webhook non valida:', e.message);
    return json({ error: 'Firma non valida.' }, 400);
  }
  const relevant = event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded';
  if (!relevant || event.data.object.payment_status !== 'paid') return json({ received: true });

  try {
    const session = await stripe.checkout.sessions.retrieve(event.data.object.id, { expand: ['line_items'] });
    for (const mail of composeOrderEmails(session, { to: emailTo, from: emailFrom })) await sendMail(mail);
    return json({ received: true });
  } catch (e) {
    console.error('Gestione ordine non riuscita:', e.message);
    return json({ error: 'Errore temporaneo.' }, 500);
  }
}
