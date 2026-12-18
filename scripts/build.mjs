/* Prepara la pubblicazione: copia in dist/ solo i file del sito e genera sitemap, robots.txt e il catalogo per il server da assets/data.js. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);
for (const f of fs.readdirSync(root)) {
  if (f.endsWith('.html')) fs.copyFileSync(path.join(root, f), path.join(dist, f));
}
for (const d of ['assets', 'img']) fs.cpSync(path.join(root, d), path.join(dist, d), { recursive: true });

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/data.js'), 'utf8'), sandbox);
const { products, projects, shop } = sandbox.window.XO;
const catalog = {
  shop: { shippingFlat: shop.shippingFlat, freeShippingFrom: shop.freeShippingFrom, maxQty: shop.maxQty },
  products: products.map((p) => ({ id: p.id, name: p.name, brand: p.brand, price: p.price })),
};
fs.writeFileSync(
  path.join(root, 'server/catalog.generated.mjs'),
  `/* File generato da scripts/build.mjs: non modificarlo. */\nexport default ${JSON.stringify(catalog, null, 2)};\n`,
);
const SITE = 'https://www.xoffice.it';
const NOT_INDEXED = ['carrello', 'checkout', 'ordine-confermato', 'prodotto', 'progetto'];
const pages = fs.readdirSync(dist).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)).filter((p) => !NOT_INDEXED.includes(p));
const paths = [
  ...pages.map((p) => (p === 'index' ? '/' : `/${p}`)),
  ...products.map((p) => `/prodotto?id=${p.id}`),
  ...projects.map((p) => `/progetto?id=${p.id}`),
];
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Sito copiato in dist/, catalogo con ${catalog.products.length} prodotti.`);
