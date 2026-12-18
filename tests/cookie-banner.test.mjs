/* Su *.netlify.app iubenda userebbe il dominio .netlify.app, che i browser rifiutano: lì il cookie del consenso va legato al solo host. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const dist = path.resolve(import.meta.dirname, '../dist');
const pages = fs.readdirSync(dist).filter((f) => f.endsWith('.html'));

function runBannerScript(page, hostname) {
  const html = fs.readFileSync(path.join(dist, page), 'utf8');
  const script = html.match(/<script>(\/\* Banner cookie iubenda[\s\S]*?)<\/script>/)?.[1];
  assert.ok(script, `banner mancante: ${page}`);
  const loaded = [];
  const window = {};
  vm.runInNewContext(script, {
    window,
    location: { protocol: 'https:', search: '', hostname },
    document: { createElement: () => ({}), head: { appendChild: (el) => loaded.push(el.src) } },
  });
  assert.equal(loaded.length, 1, `widget non caricato: ${page}`);
  return window._iub?.csConfiguration?.localConsentDomainExact;
}

test('su netlify.app il consenso viene salvato sul solo host, in ogni pagina', () => {
  for (const page of pages) {
    assert.equal(runBannerScript(page, 'esempio.netlify.app'), true, page);
    assert.equal(runBannerScript(page, 'deploy-preview-1--esempio.netlify.app'), true, page);
  }
});

test('sul dominio definitivo resta la configurazione standard di iubenda', () => {
  for (const page of pages) assert.equal(runBannerScript(page, 'www.xoffice.it'), undefined, page);
});
