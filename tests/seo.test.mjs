/* Controlla i metadati SEO delle pagine pubblicate. Il build gira prima dei test (pretest). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { addSeo } from '../scripts/seo.mjs';

const dist = path.resolve(import.meta.dirname, '../dist');
const pages = fs.readdirSync(dist).filter((f) => f.endsWith('.html')).map((f) => ({ name: f.slice(0, -5), html: fs.readFileSync(path.join(dist, f), 'utf8') }));
const count = (html, text) => html.split(text).length - 1;
const PRIVATE = ['carrello', 'checkout', 'ordine-confermato'];
const DYNAMIC = ['prodotto', 'progetto'];

test('titoli e descrizioni sono presenti e tutti diversi', () => {
  const titles = pages.map((p) => p.html.match(/<title>([^<]+)/)[1]);
  const descriptions = pages.map((p) => p.html.match(/<meta name="description" content="([^"]+)"/)[1]);
  assert.equal(new Set(titles).size, pages.length);
  assert.equal(new Set(descriptions).size, pages.length);
});

test('le pagine pubbliche hanno un solo canonical sul dominio definitivo', () => {
  for (const { name, html } of pages.filter((p) => ![...PRIVATE, ...DYNAMIC].includes(p.name))) {
    const expected = `https://www.xoffice.it/${name === 'index' ? '' : name}`;
    assert.equal(count(html, 'rel="canonical"'), 1, name);
    assert.ok(html.includes(`<link rel="canonical" href="${expected}">`), name);
    assert.ok(html.includes(`<meta property="og:url" content="${expected}">`), name);
    assert.doesNotMatch(html, /noindex/, name);
  }
});

test('carrello, checkout e conferma ordine restano fuori da Google', () => {
  for (const { name, html } of pages.filter((p) => PRIVATE.includes(p.name))) {
    assert.equal(count(html, 'content="noindex"'), 1, name);
    assert.equal(count(html, 'rel="canonical"'), 0, name);
  }
});

test('ogni pagina ha immagine e testi per le anteprime social', () => {
  for (const { name, html } of pages) {
    for (const tag of ['og:title', 'og:description', 'og:image']) assert.equal(count(html, `property="${tag}"`), 1, `${name} ${tag}`);
    const image = html.match(/og:image" content="https:\/\/www\.xoffice\.it\/([^"]+)"/)[1];
    assert.ok(fs.existsSync(path.join(dist, image)), image);
  }
});

test('la home contiene i dati aziendali strutturati', () => {
  const data = JSON.parse(pages.find((p) => p.name === 'index').html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
  assert.equal(data.legalName, 'X Office S.r.l.');
  assert.equal(data.address.addressLocality, 'Roma');
});

test('addSeo segnala una pagina senza titolo o descrizione', () => {
  assert.throws(() => addSeo('<head></head>', 'prova'), /prova/);
});
