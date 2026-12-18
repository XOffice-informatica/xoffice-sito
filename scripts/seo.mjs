/* Aggiunge alle pagine i metadati per motori di ricerca e anteprime social. Titolo e descrizione si scrivono nell'HTML di ogni pagina. */
export const SITE = 'https://www.xoffice.it';
const PRIVATE_PAGES = ['carrello', 'checkout', 'ordine-confermato'];
/* Il contenuto dipende da ?id=: canonical, descrizione e dati strutturati li imposta XO.seo in assets/app.js. */
const DYNAMIC_PAGES = ['prodotto', 'progetto'];
export const NOT_IN_SITEMAP = [...PRIVATE_PAGES, ...DYNAMIC_PAGES];

const COMPANY = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE}/#xoffice`,
  name: 'XOffice',
  legalName: 'X Office S.r.l.',
  url: `${SITE}/`,
  logo: `${SITE}/img/xo-sigla.svg`,
  image: `${SITE}/img/xo-hero.jpg`,
  description: 'Arredo ufficio, interior design e contract: consulenza, progettazione e realizzazione.',
  foundingDate: '2007',
  vatID: 'IT10183221000',
  telephone: '+39 06 5078 0120',
  email: 'info@xoffice.it',
  address: { '@type': 'PostalAddress', streetAddress: 'Via Baldovinetti 101', postalCode: '00142', addressLocality: 'Roma', addressRegion: 'RM', addressCountry: 'IT' },
};

export const pagePath = (page) => (page === 'index' ? '/' : `/${page}`);

export function addSeo(html, page) {
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
  if (!title || !description) throw new Error(`Titolo o descrizione mancante nella pagina ${page}`);

  const isPrivate = PRIVATE_PAGES.includes(page);
  const url = SITE + pagePath(page);
  const tags = [
    isPrivate && !html.includes('content="noindex"') && '<meta name="robots" content="noindex">',
    !NOT_IN_SITEMAP.includes(page) && `<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="XOffice">',
    '<meta property="og:locale" content="it_IT">',
    `<meta property="og:title" content="${title.replaceAll('"', '&quot;')}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:image" content="${SITE}/img/xo-hero.jpg">`,
    '<meta name="twitter:card" content="summary_large_image">',
    page === 'index' && `<script type="application/ld+json">${JSON.stringify(COMPANY)}</script>`,
  ].filter(Boolean);
  return html.replace('</head>', () => `${tags.join('\n')}\n</head>`);
}
