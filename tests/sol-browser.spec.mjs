import { expect, test } from '@playwright/test';
import { routes } from '../src/data.mjs';

const origin = new URL(process.env.SITE_URL || 'https://terajukinabalu.techstudio.site').origin;
const serviceRoutes = new Set(['build', 'interior', 'renovation', 'civil', 'hotel', 'floor', 'ceiling', 'aircond']);

function calculator(page) {
  const form = page.locator('[data-calculator]');
  return {
    field: (name) => form.locator(`[name="${name}"]`),
    result: form.locator('.estimate-value'),
    formula: form.locator('.estimate-formula'),
    notes: form.locator('.estimate-notes'),
    error: form.locator('.field-error'),
    contact: form.locator('.estimate-whatsapp'),
    import: form.locator('.estimate-form-link'),
  };
}

async function expectPublishablePage(page, route) {
  const response = await page.goto(route.path);
  expect(response.status(), route.path).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ms-MY');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new URL(route.path, origin).href);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', route.description);

  if (route.id === 'privacy') {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    return;
  }
  const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())['@graph'];
  const company = graph.find((entry) => entry['@type'] === 'Organization');
  expect(company.name).toBe('Teraju Kinabalu Enterprise');
  expect(company.areaServed.name).toBe('Sabah');
  expect(graph.filter((entry) => entry['@type'] === 'GeneralContractor').map((entry) => entry.address.addressLocality)).toEqual(['Kota Kinabalu', 'Semporna']);
  if (route.id !== 'home') expect(graph.some((entry) => entry['@type'] === 'BreadcrumbList')).toBe(true);
  if (serviceRoutes.has(route.id)) expect(graph.some((entry) => entry['@type'] === 'Service')).toBe(true);
}

test('all 17 pages have crawlable links, valid anchors, distinct metadata, and load without client errors', async ({ page, request, baseURL }) => {
  const errors = [];
  const missingAssets = [];
  const titles = new Set();
  const descriptions = new Set();
  const links = [];
  const ids = new Map();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', (response) => {
    if (response.url().startsWith(baseURL) && response.status() >= 400) missingAssets.push(response.url());
  });

  const knownRoutes = new Set(routes.map((route) => route.path));
  for (const route of routes) {
    await expectPublishablePage(page, route);
    titles.add(await page.title());
    descriptions.add(route.description);
    ids.set(route.path, await page.locator('[id]').evaluateAll((elements) => elements.map((element) => element.id)));
    for (const href of await page.locator('a[href]').evaluateAll((anchors) => anchors.map((anchor) => anchor.href))) {
      const url = new URL(href);
      if (url.origin === new URL(baseURL).origin) links.push({ source: route.path, url });
    }
    const ogImage = new URL(await page.locator('meta[property="og:image"]').getAttribute('content'));
    expect(ogImage.origin).toBe(origin);
    const imageResponse = await request.head(ogImage.pathname);
    expect(imageResponse.ok(), ogImage.pathname).toBe(true);
  }

  for (const { source, url } of links) {
    expect(knownRoutes.has(url.pathname), `${source} → ${url.pathname}`).toBe(true);
    if (url.hash) expect(ids.get(url.pathname), `${source} → ${url.pathname}${url.hash}`).toContain(decodeURIComponent(url.hash.slice(1)));
  }
  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
  expect(missingAssets).toEqual([]);
  expect(errors).toEqual([]);
});

test('clean URLs redirect consistently and an unknown route serves an actual noindex 404', async ({ request, page }) => {
  for (const path of ['/servis/', '/servis.html', '/servis/index.html']) {
    const redirect = await request.get(`${path}?rujukan=qa`, { maxRedirects: 0 });
    const supported = path.endsWith('/') ? [301, 307, 308] : [301, 308];
    expect(supported).toContain(redirect.status());
    expect(redirect.headers().location).toBe('/servis?rujukan=qa');
  }
  const response = await page.goto('/halaman-ujian-yang-tiada');
  expect(response.status()).toBe(404);
  expect(response.headers()['content-security-policy']).toContain("script-src 'self'");
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Halaman tidak ditemui.');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  const robots = await (await request.get('/robots.txt')).text();
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`);
  expect(sitemap.match(/<loc>/g)).toHaveLength(16);
  expect(sitemap).not.toContain('/privasi');
  expect(sitemap).toContain(`${origin}/servis/partition-siling`);
});

test('keyboard users can skip the header, open and close mobile navigation, and toggle an FAQ', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Langkau ke kandungan' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();

  const menu = page.locator('.menu-toggle');
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();

  await menu.press('Enter');
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(menu).toBeHidden();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(menu).toHaveAttribute('aria-expanded', 'false');

  await page.goto('/servis/aircond');
  const question = page.locator('summary').first();
  await question.focus();
  await page.keyboard.press('Enter');
  await expect(question.locator('..')).toHaveAttribute('open', '');
  await page.keyboard.press('Space');
  await expect(question.locator('..')).not.toHaveAttribute('open');
});

test('design and build changes categories, remembers the package, and rejects an empty area', async ({ page }) => {
  await page.goto('/servis/design-build');
  const calc = calculator(page);
  await expect(calc.result).toHaveText('RM756,000.00');
  await calc.field('variant').selectOption('bungalow-luxury');
  await expect(calc.result).toHaveText('RM864,000.00');
  await calc.field('category').selectOption('house');
  await expect(calc.field('variant')).toHaveValue('single-storey');
  await expect(calc.result).toHaveText('Dari RM450,000.00');
  await calc.field('category').selectOption('bungalow');
  await expect(calc.field('variant')).toHaveValue('bungalow-luxury');
  await calc.field('category').selectOption('shop');
  await calc.field('quantity').fill('1500');
  await expect(calc.result).toHaveText('RM630,000.00');
  await calc.field('quantity').fill('');
  await expect(calc.error).toBeVisible();
  await expect(calc.contact).not.toHaveAttribute('href');
});

test('civil converts square feet before rounding and restores estimate links after invalid input', async ({ page }) => {
  await page.goto('/servis/kejuruteraan-awam');
  const calc = calculator(page);
  await expect(calc.result).toHaveText('RM11,000.00 – RM14,000.00');
  await calc.field('unit').selectOption('sqft');
  await calc.field('quantity').fill('1000');
  await expect(calc.formula).toContainText('92.90304 m²');
  await expect(calc.result).toHaveText('RM10,219.33 – RM13,006.43');
  await calc.field('quantity').fill('-10');
  await expect(calc.field('quantity')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('.estimate-whatsapp-mirror')).not.toHaveAttribute('href');
  await page.locator('[data-select-variant="premix-50"]').click();
  await calc.field('unit').selectOption('m2');
  await calc.field('quantity').fill('50');
  await expect(calc.result).toHaveText('RM2,250.00 – RM3,000.00');
  await expect(page.locator('.estimate-whatsapp-mirror')).toHaveAttribute('href', /^https:\/\/wa\.me\//);
});

test('flooring uses an SPC threshold and independent tone/rate choices, then switches to Epoxy minimums', async ({ page }) => {
  await page.goto('/servis/lantai');
  const calc = calculator(page);
  await expect(calc.result).toHaveText('RM5,450.00');
  await page.locator('[data-tone="Gelap"]').click();
  await expect(calc.field('tone')).toHaveValue('Gelap');
  await expect(calc.result).toHaveText('RM5,450.00');
  await calc.field('rate').selectOption('regular');
  await expect(calc.result).toHaveText('RM5,950.00');
  await calc.field('quantity').fill('299');
  await expect(calc.error).toContainText('Minimum tempahan 300 kps');
  await expect(calc.import).not.toHaveAttribute('href');
  await calc.field('unit').selectOption('m2');
  await calc.field('quantity').fill('27.8');
  await expect(calc.error).toContainText('Minimum tempahan 300 kps');
  await calc.field('quantity').fill('27.9');
  await expect(calc.error).toBeHidden();
  await page.locator('[data-floor-tab="epoxy"]').click();
  await expect(calc.field('tone')).toBeHidden();
  await calc.field('unit').selectOption('sqft');
  await calc.field('quantity').fill('20');
  await expect(calc.result).toHaveText('Dari RM650.00');
  await calc.field('quantity').fill('40');
  await expect(calc.result).toHaveText('RM650.00 – RM880.00');
});

test('ceiling switches to linear units for L-Box and leaves PVC exempt from the indicative minimum', async ({ page }) => {
  await page.goto('/servis/partition-siling');
  const calc = calculator(page);
  await calc.field('quantity').fill('10');
  await expect(calc.result).toHaveText('RM99.00');
  await calc.field('category').selectOption('partition');
  await expect(calc.result).toHaveText('Dari RM650.00');
  await calc.field('category').selectOption('plaster');
  await calc.field('variant').selectOption('l-box');
  await expect(calc.field('unit')).toHaveValue('ft');
  await expect(calc.field('unit').locator('option')).toHaveText(['kaki panjang', 'm']);
  await expect(page.locator('[data-quantity-label]')).toHaveText('Panjang');
  await calc.field('quantity').fill('100');
  await expect(calc.result).toHaveText('RM1,800.00 – RM2,800.00');
  await calc.field('unit').selectOption('m');
  await expect(calc.formula).toContainText('328.08399 kaki panjang');
  await calc.field('category').selectOption('pvc');
  await expect(calc.field('unit')).toHaveValue('sqft');
  await expect(page.locator('[data-quantity-label]')).toHaveText('Keluasan');
});

test('aircond stepper respects integer quantities and relocation retains its starting price', async ({ page }) => {
  await page.goto('/servis/aircond');
  const calc = calculator(page);
  await expect(calc.result).toHaveText('RM240.00 – RM360.00');
  await page.getByRole('button', { name: 'Kurangkan satu unit' }).click();
  await page.getByRole('button', { name: 'Kurangkan satu unit' }).click();
  await expect(calc.field('quantity')).toHaveValue('1');
  await expect(page.getByRole('button', { name: 'Kurangkan satu unit' })).toBeDisabled();
  await page.getByRole('button', { name: 'Tambah satu unit' }).press('Enter');
  await expect(calc.field('quantity')).toHaveValue('2');
  await calc.field('variant').selectOption('relocate');
  await expect(calc.result).toHaveText('Dari RM360.00');
  await calc.field('quantity').fill('1.5');
  await expect(calc.error).toContainText('nombor bulat positif');
  await expect(calc.contact).toHaveAttribute('aria-disabled', 'true');
  await calc.field('quantity').fill('3');
  await calc.field('variant').selectOption('install-1hp');
  await expect(calc.result).toHaveText('RM750.00 – RM1,050.00');
  await expect(calc.notes).toContainText('upah sahaja');
});

test('an estimate imports its tone, rate and location and leaves a new independent quote untouched', async ({ page }) => {
  await page.goto('/servis/lantai');
  const calc = calculator(page);
  await calc.field('location').selectOption('Semporna');
  await calc.field('rate').selectOption('regular');
  await page.locator('[data-tone="Kelabu"]').click();
  const message = new URL(await calc.contact.getAttribute('href'));
  expect(message.pathname).toBe('/60138525688');
  expect(message.searchParams.get('text')).toContain('Kelabu');
  await calc.import.click();
  const quote = page.locator('.quote-form');
  await expect(page).toHaveURL(/\/hubungi\?/);
  await expect(quote.locator('.estimate-import')).toContainText('RM5,950.00');
  await expect(quote.locator('.estimate-import')).toContainText('Tona contoh: Kelabu');
  await expect(quote.locator('[name="location"]')).toHaveValue('Semporna');
  await expect(quote.locator('[name="branch"]')).toHaveValue('semporna');

  await page.goto('/hubungi?servis=Design%20%26%20Build&lokasi=Ranau#borang');
  await expect(quote.locator('.estimate-import')).toBeHidden();
  await expect(quote.locator('[name="location"]')).toHaveValue('Ranau');
  await expect(quote.locator('[name="service"]')).toHaveValue('Design & Build');
});

test('coverage and consent validation prepare the correct WhatsApp fallback without sending', async ({ page }) => {
  await page.addInitScript(() => {
    window.qaOpenedUrls = [];
    window.open = (url) => { window.qaOpenedUrls.push(String(url)); return null; };
  });
  await page.goto('/liputan-sabah');
  await page.locator('[name="district"]').selectOption('Semporna');
  await page.locator('#coverage-form').getByRole('button', { name: /Semak Lokasi/ }).click();
  await expect(page.locator('#coverage-result')).toContainText('Semporna');
  await page.getByRole('link', { name: 'Bincang Lokasi Ini' }).click();
  const quote = page.locator('.quote-form');
  await expect(quote.locator('[name="location"]')).toHaveValue('Semporna');
  await expect(quote.locator('[name="service"]')).toHaveValue('Design & Build');
  await quote.locator('[name="name"]').fill('Ujian borang');
  await quote.locator('[name="phone"]').fill('0123456789');
  await quote.locator('[name="branch"]').selectOption('semporna');
  await quote.locator('button[type="submit"]').click();
  expect(await page.evaluate(() => window.qaOpenedUrls)).toEqual([]);
  await quote.locator('[name="consent"]').check();
  await quote.locator('button[type="submit"]').click();
  const fallback = quote.getByRole('link', { name: 'Buka WhatsApp & Semak Mesej' });
  await expect(fallback).toHaveAttribute('href', /^https:\/\/wa\.me\/60138525688\?text=/);
  await expect(quote.locator('.form-status')).toContainText('Semak dan tekan Hantar dalam WhatsApp');
  const outgoing = new URL((await page.evaluate(() => window.qaOpenedUrls))[0]);
  expect(outgoing.searchParams.get('text')).toContain('Lokasi projek: Semporna');
});

test('gallery categories are keyboard-selectable and Semua restores all concept cards', async ({ page }) => {
  await page.goto('/inspirasi');
  await expect(page.locator('[data-category]:visible')).toHaveCount(6);
  const filter = page.getByRole('button', { name: 'Interior', exact: true });
  await filter.press('Enter');
  await expect(filter).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-category]:visible')).toHaveCount(3);
  await page.getByRole('button', { name: 'Semua', exact: true }).press('Space');
  await expect(page.locator('[data-category]:visible')).toHaveCount(6);
});
