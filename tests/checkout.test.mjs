import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import Stripe from 'stripe';
import realCatalog from '../server/catalog.generated.mjs';
import { priceCart, validateCustomer } from '../server/order.mjs';
import { createCheckout, orderStatus, stripeWebhook } from '../server/handlers.mjs';

const catalog = {
  shop: { shippingFlat: 15, freeShippingFrom: 195, maxQty: 20 },
  products: [
    { id: 'caro', name: 'Tavolo', brand: 'Marchio', price: 1000 },
    { id: 'economico', name: 'Lampada', brand: 'Marchio', price: 50 },
  ],
};
const address = { address: 'Via Roma 1', zip: '00100', city: 'Roma', province: 'rm' };
const valid = (over = {}) => ({
  cart: [{ id: 'caro', q: 2 }],
  customerType: 'privato', firstName: 'Mario', lastName: 'Rossi', email: 'mario@example.com', phone: '+39 333 1234567',
  country: 'IT', shipping: address, billingSame: true, termsAccepted: true, privacyAccepted: true, ...over,
});
const post = (body) => new Request('https://sito.test/api/create-checkout', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) });
const fakeStripe = () => {
  const calls = [];
  return { calls, checkout: { sessions: { create: async (p) => { calls.push(p); return { url: 'https://checkout.stripe.test/abc' }; } } } };
};
const deps = (stripe) => ({ stripe, catalog, baseUrl: 'https://sito.test' });

test('il catalogo generato contiene i prezzi del sito', () => {
  assert.deepEqual(realCatalog.shop, { shippingFlat: 15, freeShippingFrom: 195, maxQty: 20 });
  assert.equal(realCatalog.products.find((p) => p.id === 'nvl').price, 12428);
});

test('totali: spedizione sotto e sopra soglia, importi in centesimi', () => {
  assert.equal(priceCart([{ id: 'economico', q: 1 }], catalog).total, 6500);
  const free = priceCart([{ id: 'economico', q: 4 }], catalog);
  assert.equal(free.shipping, 0);
  assert.equal(free.total, 20000);
  assert.equal(priceCart([{ id: 'economico', q: 3 }, { id: 'economico', q: 1 }], catalog).items[0].quantity, 4);
});

test('carrello manomesso rifiutato', () => {
  for (const cart of [[], null, [{ id: 'caro', q: -3 }], [{ id: 'caro', q: 1.5 }], [{ id: 'caro', q: '2' }], [{ id: 'nope', q: 1 }], [{ id: 'caro', q: 21 }], [{ id: 'caro', q: 11 }, { id: 'caro', q: 10 }]]) {
    assert.ok(priceCart(cart, catalog).error, JSON.stringify(cart));
  }
});

test('il prezzo inviato dal browser viene ignorato', async () => {
  const stripe = fakeStripe();
  const res = await createCheckout(post(valid({ cart: [{ id: 'caro', q: 1, price: 1 }], total: 1, amount: 1 })), deps(stripe));
  assert.equal(res.status, 200);
  assert.equal(stripe.calls[0].line_items[0].price_data.unit_amount, 100000);
});

test('sessione: redirect, spedizione e dati di fatturazione', async () => {
  const stripe = fakeStripe();
  const res = await createCheckout(post(valid({
    customerType: 'azienda', company: 'ACME Srl', vatNumber: '12345678901', sdi: 'abc1234', billingSame: false,
    billing: { address: 'Via Milano 2', zip: '20100', city: 'Milano', province: 'MI' },
  })), deps(stripe));
  assert.deepEqual(await res.json(), { url: 'https://checkout.stripe.test/abc' });
  const p = stripe.calls[0];
  assert.equal(p.success_url, 'https://sito.test/ordine-confermato.html?session_id={CHECKOUT_SESSION_ID}');
  assert.equal(p.cancel_url, 'https://sito.test/checkout.html?annullato=1');
  assert.equal(p.shipping_options[0].shipping_rate_data.fixed_amount.amount, 0);
  assert.equal(p.metadata.vat_number, '12345678901');
  assert.equal(p.metadata.sdi, 'ABC1234');
  assert.equal(p.metadata.shipping_address, 'Via Roma 1, 00100 Roma (RM)');
  assert.equal(p.metadata.billing_address, 'Via Milano 2, 20100 Milano (MI)');
  for (const v of Object.values(p.metadata)) assert.ok(v.length <= 500);
});

test('note lunghe restano nel limite dei metadata', async () => {
  const stripe = fakeStripe();
  await createCheckout(post(valid({ notes: 'x'.repeat(5000) })), deps(stripe));
  assert.equal(stripe.calls[0].metadata.notes.length, 500);
});

test('dati cliente non validi', () => {
  const bad = [
    { firstName: '' }, { email: 'non-email' }, { phone: 'abc' }, { country: 'FR' }, { termsAccepted: false }, { privacyAccepted: undefined },
    { taxCode: 'CORTO' }, { shipping: { ...address, zip: 'ABCDE' } }, { shipping: { ...address, province: 'ROMA1' } },
    { billingSame: false, billing: {} },
    { customerType: 'azienda', company: '', vatNumber: '12345678901', sdi: '1234567' },
    { customerType: 'azienda', company: 'A', vatNumber: '123', sdi: '1234567' },
    { customerType: 'azienda', company: 'A', vatNumber: '12345678901' },
    { customerType: 'azienda', company: 'A', vatNumber: '123456789012', sdi: '1234567' },
    { customerType: 'azienda', company: 'A', vatNumber: '12345678901', sdi: '12345678' },
    { taxCode: 'RSSMRA80A01H501UX' }, { shipping: { ...address, zip: '001000' } },
  ];
  for (const over of bad) assert.ok(validateCustomer(valid(over)).errors.length, JSON.stringify(over));
  assert.deepEqual(validateCustomer(valid()).errors, []);
  assert.deepEqual(validateCustomer(valid({ customerType: 'azienda', company: 'A', vatNumber: '12345678901', pec: 'a@pec.it' })).errors, []);
});

test('i campi su una riga non possono contenere a capo', () => {
  assert.equal(validateCustomer(valid({ firstName: 'Mario\r\nBcc: x@y.it' })).customer.firstName, 'Mario Bcc: x@y.it');
});

test('richieste errate non arrivano a Stripe', async () => {
  const stripe = fakeStripe();
  assert.equal((await createCheckout(post('{rotto'), deps(stripe))).status, 400);
  assert.equal((await createCheckout(post('x'.repeat(20001)), deps(stripe))).status, 413);
  assert.equal((await createCheckout(new Request('https://sito.test/'), deps(stripe))).status, 405);
  assert.equal((await createCheckout(post(valid({ cart: [] })), deps(stripe))).status, 400);
  assert.equal(stripe.calls.length, 0);
});

test('errore Stripe: messaggio generico al cliente', async () => {
  const stripe = { checkout: { sessions: { create: async () => { throw new Error('sk_test_segreta'); } } } };
  const res = await createCheckout(post(valid()), deps(stripe));
  assert.equal(res.status, 502);
  assert.ok(!(await res.text()).includes('sk_test'));
});

test('il vero SDK Stripe accetta e invia i parametri della sessione', async () => {
  let received = '';
  const srv = http.createServer((req, res) => {
    req.on('data', (d) => { received += d; });
    req.on('end', () => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ id: 'cs_test_1', object: 'checkout.session', url: 'https://checkout.stripe.test/ok' })); });
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const stripe = new Stripe('sk_test_finta', { host: '127.0.0.1', port: srv.address().port, protocol: 'http', maxNetworkRetries: 0 });
  const res = await createCheckout(post(valid()), deps(stripe));
  await new Promise((r) => srv.close(r));
  assert.deepEqual(await res.json(), { url: 'https://checkout.stripe.test/ok' });
  const form = new URLSearchParams(received);
  assert.equal(form.get('mode'), 'payment');
  assert.equal(form.get('line_items[0][price_data][unit_amount]'), '100000');
  assert.equal(form.get('line_items[0][quantity]'), '2');
});

test('stato ordine: pagato, in attesa, id non valido', async () => {
  const req = (id) => new Request(`https://sito.test/api/order-status?session_id=${id}`);
  const stripeWith = (s) => ({ checkout: { sessions: { retrieve: async (id) => ({ id, metadata: { first_name: 'Mario' }, ...s }) } } });
  const paid = await (await orderStatus(req('cs_test_abc1234567890'), { stripe: stripeWith({ status: 'complete', payment_status: 'paid' }) })).json();
  assert.equal(paid.paid, true);
  assert.equal(paid.firstName, 'Mario');
  const pending = await (await orderStatus(req('cs_test_abc'), { stripe: stripeWith({ status: 'complete', payment_status: 'unpaid' }) })).json();
  assert.deepEqual([pending.paid, pending.pending], [false, true]);
  const open = await (await orderStatus(req('cs_test_abc'), { stripe: stripeWith({ status: 'open', payment_status: 'unpaid' }) })).json();
  assert.deepEqual([open.paid, open.pending], [false, false]);
  assert.equal((await orderStatus(req('../../x'), { stripe: stripeWith({}) })).status, 404);
});

const SECRET = 'whsec_prova';
const paidSession = {
  id: 'cs_test_0123456789abcdef', customer_details: { email: 'mario@example.com' }, amount_total: 200000, total_details: { amount_shipping: 0 },
  line_items: { data: [{ quantity: 2, description: 'Tavolo', amount_total: 200000 }] },
  metadata: { first_name: 'Mario', last_name: 'Rossi', phone: '333', shipping_address: 'Via Roma 1', billing_address: 'Via Roma 1', customer_type: 'azienda', company: 'ACME', vat_number: '12345678901', sdi: 'ABC1234' },
};
function webhookReq(event, secret = SECRET) {
  const stripe = new Stripe('sk_test_finta');
  const payload = JSON.stringify(event);
  const sig = stripe.webhooks.generateTestHeaderString({ payload, secret });
  return new Request('https://sito.test/api/stripe-webhook', { method: 'POST', body: payload, headers: { 'stripe-signature': sig } });
}
function webhookDeps(sendMail = async () => {}) {
  const stripe = new Stripe('sk_test_finta');
  stripe.checkout.sessions.retrieve = async () => paidSession;
  return { stripe, webhookSecret: SECRET, sendMail, emailTo: 'commerciale@xoffice.it', emailFrom: 'ordini@xoffice.it' };
}
const event = (type, payment_status = 'paid') => ({ id: 'evt_1', object: 'event', type, data: { object: { id: paidSession.id, payment_status } } });

test('webhook: firma falsa rifiutata e nessuna email', async () => {
  const sent = [];
  const res = await stripeWebhook(webhookReq(event('checkout.session.completed'), 'whsec_sbagliato'), webhookDeps(async (m) => sent.push(m)));
  assert.equal(res.status, 400);
  assert.equal(sent.length, 0);
});

test('webhook: pagamento confermato invia le due email', async () => {
  const sent = [];
  const res = await stripeWebhook(webhookReq(event('checkout.session.completed')), webhookDeps(async (m) => sent.push(m)));
  assert.equal(res.status, 200);
  assert.deepEqual(sent.map((m) => m.to), ['commerciale@xoffice.it', 'mario@example.com']);
  assert.match(sent[0].text, /Partita IVA: 12345678901/);
  assert.match(sent[0].text, /2 x Tavolo/);
  assert.ok(!sent[1].text.includes('12345678901'));
});

test('webhook: pagamento non ancora incassato o evento estraneo non inviano email', async () => {
  const sent = [];
  const d = webhookDeps(async (m) => sent.push(m));
  assert.equal((await stripeWebhook(webhookReq(event('checkout.session.completed', 'unpaid')), d)).status, 200);
  assert.equal((await stripeWebhook(webhookReq(event('payment_intent.created')), d)).status, 200);
  assert.equal(sent.length, 0);
  assert.equal((await stripeWebhook(webhookReq(event('checkout.session.async_payment_succeeded')), d)).status, 200);
  assert.equal(sent.length, 2);
});

test('webhook: se l\'email fallisce risponde 500 così Stripe ritenta', async () => {
  const res = await stripeWebhook(webhookReq(event('checkout.session.completed')), webhookDeps(async () => { throw new Error('SMTP giù'); }));
  assert.equal(res.status, 500);
});
