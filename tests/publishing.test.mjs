/* Controlla ciò che serve al passaggio dal vecchio sito: redirect, sitemap e robots. Il build gira prima dei test (pretest). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import catalog from '../server/catalog.generated.mjs';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const pageExists = (pathname) => fs.existsSync(path.join(root, 'dist', pathname === '/' ? 'index.html' : `${pathname}.html`));
const redirects = [...read('netlify.toml').matchAll(/from = "([^"]+)"\s+to = "([^"]+)"/g)].map(([, from, to]) => ({ from, to }));

const OLD_PATHS = [
  '/nuovi-arrivi', '/prenota-una-consulenza', '/privacy-policy', '/termini-condizioni', '/cookie-policy',
  '/politica-parita-di-genere', '/paypal-checkout', '/order-confirmation', '/info/*',
  '/category/librerie', '/category/sedie', '/category/tavoli', '/product/duded',
  '/product/nvl-tavolo-250x130-cm---x131-pietra-ricostruita-bianco-calce', '/product/random-2c---3c-libreria',
];

test('ogni indirizzo del vecchio sito ha un redirect', () => {
  const sources = redirects.map((r) => r.from);
  assert.deepEqual(OLD_PATHS.filter((p) => !sources.includes(p)), []);
});

test('i redirect restano sul dominio e portano a pagine e prodotti esistenti', () => {
  for (const { to } of redirects) {
    assert.match(to, /^\/(?!\/)/);
    const url = new URL(to, 'https://www.xoffice.it');
    assert.ok(pageExists(url.pathname), `pagina mancante: ${to}`);
    if (url.pathname === '/prodotto') assert.ok(catalog.products.some((p) => p.id === url.searchParams.get('id')), `prodotto mancante: ${to}`);
  }
});

test('la sitemap elenca solo pagine esistenti ed esclude carrello e ordini', () => {
  const urls = [...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc));
  assert.ok(urls.length > 10);
  for (const url of urls) {
    assert.equal(url.origin, 'https://www.xoffice.it');
    assert.ok(pageExists(url.pathname), `pagina mancante: ${url}`);
    assert.doesNotMatch(url.pathname, /carrello|checkout|ordine/);
  }
});

test('robots.txt viene pubblicato e indica la sitemap', () => {
  assert.match(read('dist/robots.txt'), /^Sitemap: https:\/\/www\.xoffice\.it\/sitemap\.xml$/m);
});
