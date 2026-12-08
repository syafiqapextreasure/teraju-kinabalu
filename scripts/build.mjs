import { createHash } from 'node:crypto';
import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { business, routes } from '../src/data.mjs';
import { esc, footer, header } from '../src/components.mjs';
import { pageRenderers } from '../src/pages.mjs';

const projectDirectory = fileURLToPath(new URL('../', import.meta.url));
const outputDirectory = resolve(projectDirectory, 'dist');
const site = new URL(business.site);
if (!['https:', 'http:'].includes(site.protocol) || site.pathname !== '/' || site.search || site.hash || site.username || site.password) {
  throw new Error('SITE_URL must be the site origin, such as https://terajukinabalu.techstudio.site.');
}

const businessId = `${site.origin}/#organization`;
const websiteId = `${site.origin}/#website`;
const sabah = { '@type': 'AdministrativeArea', name: 'Sabah' };
const serviceByRoute = {
  tiles: 'Pemasangan Tiles, Marble, Granite & Skirting',
  painting: 'Mengecat & Repainting Dalaman dan Luaran',
  restaurant: 'Interior Design & Renovasi Kedai Restoran',
  foodcourt: 'Design & Build Food Court & Kios',
  build: 'Design & Build',
  interior: 'Interior Design',
  renovation: 'Full Renovation',
  civil: 'Kejuruteraan Awam',
  hotel: 'Renovasi Hotel & Hospitaliti',
  floor: 'Lantai SPC & Epoxy',
  ceiling: 'Siling',
  partition: 'Partition',
  plumbing: 'Paip, Pam & Tangki',
  cabinets: 'Kabinet & Wardrobe',
  tinted: 'Tinted',
  aircond: 'Servis Aircond',
};
const pagePresentation = {
  tiles: ['Tiles, Marble & Granite', 'hero-tiles'],
  painting: ['Mengecat & Repainting', 'hero-painting-v2'],
  restaurant: ['Renovasi Kedai & Restoran', 'hero-restaurant'],
  foodcourt: ['Food Court & Kios', 'hero-foodcourt'],
  home: ['Utama', 'hero-home'],
  services: ['Servis', 'office'],
  build: ['Design & Build', 'hero-build'],
  interior: ['Interior Design', 'hero-interior'],
  renovation: ['Full Renovation', 'hero-renovation'],
  civil: ['Kejuruteraan Awam', 'hero-civil-v3'],
  hotel: ['Renovasi Hotel', 'hero-hotel'],
  inspiration: ['Inspirasi', 'kitchen'],
  detail: ['Banglo Moden', 'hero-home-1024'],
  about: ['Tentang Kami', 'hero-about'],
  coverage: ['Liputan Sabah', 'sabah-map'],
  contact: ['Hubungi', 'hero-contact'],
  privacy: ['Privasi', 'hero-privacy'],
  floor: ['Lantai SPC & Epoxy', 'hero-floor-overview'],
  ceiling: ['Siling', 'hero-ceiling-v2'],
  partition: ['Partition', 'hero-ceiling'],
  plumbing: ['Paip, Pam & Tangki', 'hero-plumbing-v3'],
  cabinets: ['Kabinet & Wardrobe', 'hero-cabinets'],
  tinted: ['Tinted', 'hero-tinted'],
  aircond: ['Servis Aircond', 'hero-aircond-v3'],
};
const fontFiles = [
  ['inter', '400', 'normal'], ['inter', '500', 'normal'], ['inter', '600', 'normal'], ['inter', '700', 'normal'],
  ['libre-baskerville', '400', 'normal'], ['libre-baskerville', '700', 'normal'], ['libre-baskerville', '400', 'italic'],
];

function absolute(path) {
  return new URL(path, site).href;
}

function breadcrumbs(route) {
  const parents = ['/'];
  const pieces = route.path.slice(1).split('/');
  for (let index = 1; index <= pieces.length; index += 1) {
    parents.push(`/${pieces.slice(0, index).join('/')}`);
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${absolute(route.path)}#breadcrumb`,
    itemListElement: parents.map((path, index) => {
      const { id } = routes.find((candidate) => candidate.path === path);
      return { '@type': 'ListItem', position: index + 1, name: pagePresentation[id][0], item: absolute(path) };
    }),
  };
}

function structuredData(route) {
  const url = absolute(route.path);
  const organization = {
    '@type': 'Organization',
    '@id': businessId,
    name: business.name,
    identifier: { '@type': 'PropertyValue', propertyID: 'Company Registration No', value: business.registrationNumber },
    url: absolute('/'),
    logo: absolute('/assets/brand-puncak-emblem.webp'),
    areaServed: sabah,
    location: business.branches.map((branch) => ({ '@id': `${absolute('/hubungi')}#${branch.id}` })),
  };
  const locations = business.branches.map((branch) => ({
    '@type': 'GeneralContractor',
    '@id': `${absolute('/hubungi')}#${branch.id}`,
    name: `${business.name} – ${branch.title}`,
    url: absolute('/hubungi'),
    parentOrganization: { '@id': businessId },
    telephone: branch.tel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.address.replace(/, \d{5} [^,]+, Sabah$/, ''),
      postalCode: branch.id === 'kk' ? '88100' : '91308',
      addressLocality: branch.name,
      addressRegion: 'Sabah',
      addressCountry: 'MY',
    },
    areaServed: sabah,
  }));
  const website = { '@type': 'WebSite', '@id': websiteId, url: absolute('/'), name: business.name, inLanguage: 'ms-MY', publisher: { '@id': businessId } };
  const webpage = { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: route.title, description: route.description, inLanguage: 'ms-MY', isPartOf: { '@id': websiteId } };
  const graph = [organization, ...locations, website, webpage];

  if (route.path !== '/') {
    const trail = breadcrumbs(route);
    webpage.breadcrumb = { '@id': trail['@id'] };
    graph.push(trail);
  }
  const service = serviceByRoute[route.id];
  if (service) {
    const id = `${url}#service`;
    webpage.mainEntity = { '@id': id };
    graph.push({ '@type': 'Service', '@id': id, name: service, serviceType: service, url, description: route.description, areaServed: sabah, provider: { '@id': businessId } });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

function documentHead(route, jsonLd, indexable) {
  const url = absolute(route.path);
  const title = route.id === 'home' ? `${route.title} | ${business.name}` : route.title;
  const [label, image] = pagePresentation[route.id];
  const imageUrl = absolute(`/assets/${image}.webp`);
  const imageAlt = route.id === 'coverage' ? 'Peta Liputan Sabah' : label;

  return `<title>${esc(title)}</title>
  <meta name="description" content="${esc(route.description)}">
  ${indexable ? '' : '<meta name="robots" content="noindex">'}
  <link rel="canonical" href="${esc(url)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ms_MY">
  <meta property="og:site_name" content="${esc(business.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(route.description)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(imageUrl)}">
  <meta property="og:image:alt" content="${esc(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  ${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}`;
}

function document(page, head, content, revision) {
  // Capitalize heading words while retaining acronyms, numbers and markup.
  content = content.replace(/(<h[1-6]\b[^>]*>)([\s\S]*?)(<\/h[1-6]>)/g, (_, open, text, close) => open + text.split(/(<[^>]*>)/g).map(part => part.startsWith('<') ? part : part.replace(/(^|[\s—–/])([a-zà-ž])/g, (match, space, char) => space + char.toLocaleUpperCase('ms-MY'))).join('') + close);
  return `<!doctype html>
<html lang="ms-MY">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#061d49">
  <link rel="icon" href="/assets/brand-puncak-emblem.webp" type="image/webp">
  <link rel="stylesheet" href="/css/site-${revision}.css">
  <script type="module" src="/js/site-${revision}.mjs"></script>
  ${head}
</head>
<body data-page="${esc(page)}">
  ${header(page)}
  <main id="main" tabindex="-1">${content}</main>
  ${footer()}
</body>
</html>
`;
}

export function securityHeaders(hashes = []) {
  return {
    'Content-Security-Policy': [
      "default-src 'self'",
      `script-src 'self'${hashes.length ? ` ${hashes.join(' ')}` : ''}`,
      "style-src 'self'",
      "img-src 'self' data:",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-src https://www.google.com https://maps.google.com",
      "base-uri 'none'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",
    ].join('; '),
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Content-Type-Options': 'nosniff',
  };
}

function generatedHeaders(hashes) {
  const common = Object.entries(securityHeaders(hashes)).map(([name, value]) => `  ${name}: ${value}`).join('\n');
  const cache = '/assets/*\n  Cache-Control: public, max-age=3600\n\n/css/*\n  Cache-Control: no-cache\n\n/js/*\n  Cache-Control: no-cache';
  return `/*\n${common}\n\n${cache}\n`;
}

async function copyFonts(stage) {
  const target = join(stage, 'assets', 'fonts');
  await mkdir(target, { recursive: true });
  const fromPackage = (name, ...parts) => join(projectDirectory, 'node_modules', '@fontsource', name, ...parts);
  await Promise.all(fontFiles.map(([name, weight, style]) => {
    const filename = `${name}-${weight}${style === 'italic' ? '-italic' : ''}.woff2`;
    return cp(fromPackage(name, 'files', `${name}-latin-${weight}-${style}.woff2`), join(target, filename));
  }));
  await Promise.all(['inter', 'libre-baskerville'].map((name) => cp(fromPackage(name, 'LICENSE'), join(target, `${name}-LICENSE.txt`))));
}

async function removeGenerated(directory) {
  const target = resolve(directory);
  const name = basename(target);
  if (dirname(target) !== resolve(projectDirectory) || (name !== 'dist' && !name.startsWith('.site-build-'))) {
    throw new Error(`Refusing to remove a directory outside the generated site paths: ${target}`);
  }
  await rm(target, { recursive: true, force: true });
}

export async function build() {
  const stage = await mkdtemp(join(projectDirectory, '.site-build-'));
  const hashes = [];
  const indexableRoutes = routes.filter(({ id }) => id !== 'privacy');

  try {
    await cp(join(projectDirectory, 'public'), stage, { recursive: true });
    await copyFonts(stage);
    // Version the entire module graph, so cached entry points and imports cannot
    // leave newly deployed markup wired to a previous calculator implementation.
    const moduleNames = (await readdir(join(stage, 'js'))).filter(name => name.endsWith('.mjs')).sort();
    const modules = await Promise.all(moduleNames.map(async name => [name, await readFile(join(stage, 'js', name), 'utf8')]));
    const css = await readFile(join(stage, 'css/site.css'), 'utf8');
    const revision = createHash('sha256').update(JSON.stringify(modules)).update(css).digest('hex').slice(0, 16);
    for (const [name, source] of modules) {
      const versioned = source.replace(/(['"])\.\/([\w-]+)\.mjs\1/g, (_, quote, dependency) => `${quote}./${dependency}-${revision}.mjs${quote}`);
      await writeFile(join(stage, 'js', name.replace('.mjs', `-${revision}.mjs`)), versioned);
    }
    await writeFile(join(stage, 'css', `site-${revision}.css`), css);

    for (const route of routes) {
      const indexable = route.id !== 'privacy';
      const jsonLd = indexable ? structuredData(route) : '';
      if (jsonLd) hashes.push(`'sha256-${createHash('sha256').update(jsonLd).digest('base64')}'`);
      const folder = join(stage, route.path.slice(1));
      await mkdir(folder, { recursive: true });
      await writeFile(join(folder, 'index.html'), document(route.id, documentHead(route, jsonLd, indexable), pageRenderers[route.id](), revision));
    }

    const notFound = '<section class="section"><div class="shell"><p>404</p><h1>Halaman tidak ditemui.</h1><p>Pilih Utama atau terokai servis kami untuk meneruskan.</p><a class="button" href="/">Kembali ke Utama</a></div></section>';
    await writeFile(join(stage, '404.html'), document('404', `<title>Halaman tidak ditemui | ${esc(business.name)}</title>\n  <meta name="robots" content="noindex">`, notFound, revision));

    const sitemap = indexableRoutes.map(({ path }) => `  <url><loc>${esc(absolute(path))}</loc></url>`).join('\n');
    await Promise.all([
      writeFile(join(stage, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`),
      writeFile(join(stage, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`),
      writeFile(join(stage, '_headers'), generatedHeaders(hashes)),
      writeFile(join(stage, '_redirects'), ['/index.html / 301', ...['/servis/sokongan','/servis/sokongan/','/servis/sokongan.html','/servis/sokongan/index.html'].map(path => `${path} /servis 301`), ...['/servis/partition-siling','/servis/partition-siling/','/servis/partition-siling.html','/servis/partition-siling/index.html'].map(path => `${path} /servis/siling 301`), ...routes.filter(route => route.path !== '/').flatMap(route => [`${route.path}.html ${route.path} 301`, `${route.path}/index.html ${route.path} 301`])].join('\n') + '\n'),
    ]);

    await removeGenerated(outputDirectory);
    await rename(stage, outputDirectory);
  } finally {
    await removeGenerated(stage);
  }

  console.log(`Built ${routes.length} pages plus the 404 page in ${outputDirectory}`);
  return outputDirectory;
}

export async function previewHeaders() {
  const text = await readFile(join(outputDirectory, '_headers'), 'utf8');
  const general = text.split('\n\n')[0].split('\n').slice(1);
  return Object.fromEntries(general.map((line) => {
    const separator = line.indexOf(':');
    return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
  }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await build();
