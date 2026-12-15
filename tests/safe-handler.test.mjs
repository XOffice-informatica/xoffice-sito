import test from 'node:test';
import assert from 'node:assert/strict';
import { safeHandler } from '../server/safe-handler.mjs';

const req = () => new Request('https://sito.test/api/x');

test('configurazione mancante: risposta generica senza dettagli interni', async () => {
  const errors = [];
  const original = console.error;
  console.error = (...args) => errors.push(args.join(' '));
  try {
    const handler = safeHandler('prova', () => { throw new Error("Variabile d'ambiente mancante: STRIPE_SECRET_KEY"); });
    const res = await handler(req());
    const text = await res.text();
    assert.equal(res.status, 500);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.deepEqual(JSON.parse(text), { error: 'Servizio non disponibile in questo momento. Riprova tra poco o contattaci.' });
    assert.doesNotMatch(text, /STRIPE|stack|file:/);
    assert.match(errors.join('\n'), /prova.*STRIPE_SECRET_KEY/);
  } finally {
    console.error = original;
  }
});

test('anche gli errori asincroni restano generici', async () => {
  const original = console.error;
  console.error = () => {};
  try {
    const res = await safeHandler('prova', async () => { throw new Error('dettaglio interno'); })(req());
    assert.equal(res.status, 500);
    assert.doesNotMatch(await res.text(), /dettaglio interno/);
  } finally {
    console.error = original;
  }
});

test('le risposte normali passano invariate', async () => {
  const res = await safeHandler('prova', () => Response.json({ ok: true }, { status: 201 }))(req());
  assert.equal(res.status, 201);
  assert.deepEqual(await res.json(), { ok: true });
});
