import { expect, test } from '@playwright/test';
import { business, routes } from '../src/data.mjs';

const restaurantPath = '/servis/renovasi-kedai-restoran';
const foodCourtPath = '/servis/food-court-kios';

test('returning visitors bypass a cached script from before commercial calculators existed', async ({ page }) => {
  await page.route('**/js/site.mjs', route => route.fulfill({
    contentType: 'text/javascript', body: 'window.staleCalculatorScript = true;',
  }));
  await page.goto(restaurantPath);
  const calc = calculator(page, 'restaurant');
  await calc.field('type').selectOption('seafood');
  await expect(calc.value).toHaveText('RM850,000.00');
  await calc.field('area').fill('1200');
  await calc.form.getByRole('button', { name: 'Kira Anggaran' }).click();
  await expect(calc.value).toHaveText('RM408,000.00');
  await expect(calc.formula).toHaveText('1,200 kps × RM340/kps');
  expect(await page.evaluate(() => window.staleCalculatorScript)).toBeUndefined();
  await page.goto(foodCourtPath);
  const food = calculator(page, 'food-court');
  await food.field('occupiedStalls').fill('6');
  await food.field('rentPerStall').fill('2500');
  await food.form.getByRole('button', { name: 'Kira Anggaran' }).click();
  await expect(food.value).toHaveText('RM15,000.00');
  await expect(food.result.getByText('RM1,200,000.00', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => window.staleCalculatorScript)).toBeUndefined();
});

function calculator(page, name) {
  const form = page.locator(`[data-commercial-calculator="${name}"]`);
  return {
    form,
    field: (fieldName) => form.locator(`[name="${fieldName}"]`),
    value: form.locator('[data-commercial-value]'),
    formula: form.locator('[data-commercial-formula]'),
    error: form.locator('[data-commercial-error]'),
    result: form.locator('.calculator-result'),
    contact: form.locator('[data-commercial-contact]'),
  };
}

async function whatsAppDraft(contact, number) {
  await expect(contact).toHaveAttribute('href', /^https:\/\/wa\.me\//);
  const destination = new URL(await contact.getAttribute('href'));
  expect(destination.pathname).toBe(`/${number}`);
  const message = destination.searchParams.get('text');
  expect(message).toContain('Teraju Kinabalu (M) Sdn. Bhd.');
  return message;
}

test('restaurant rates, sample quantities and metric conversions work on the integrated page', async ({ page }) => {
  await page.goto(restaurantPath);
  const calc = calculator(page, 'restaurant');
  await expect(calc.value).toHaveText('RM336,000.00');
  await expect(calc.formula).toHaveText('1,200 kps × RM280/kps');

  await calc.field('type').selectOption('seafood');
  await expect(calc.field('area')).toHaveValue('2500');
  await expect(calc.value).toHaveText('RM850,000.00');
  await calc.field('unit').selectOption('m2');
  await calc.field('area').fill('232.2576');
  await expect(calc.formula).toHaveText('2,500 kps × RM340/kps');
  await expect(calc.value).toHaveText('RM850,000.00');

  await calc.field('type').selectOption('hainanese');
  await expect(calc.field('unit')).toHaveValue('sqft');
  await expect(calc.field('area')).toHaveValue('1200');
  await calc.field('type').selectOption('seafood');
  await expect(calc.field('unit')).toHaveValue('m2');
  await expect(calc.field('area')).toHaveValue('232.2576');
  await expect(calc.value).toHaveText('RM850,000.00');
});

test('the seafood example card opens the calculator with its matching package', async ({ page }) => {
  await page.goto(restaurantPath);
  const calc = calculator(page, 'restaurant');
  await page.locator('a[data-restaurant-type="seafood"]').first().click();
  await expect(page).toHaveURL(/#kalkulator$/);
  await expect(calc.field('type')).toHaveValue('seafood');
  await expect(calc.field('area')).toHaveValue('2500');
  await expect(calc.value).toHaveText('RM850,000.00');
});

test('restaurant rejects invalid area and routes drafts automatically by project location', async ({ page }) => {
  await page.goto(restaurantPath);
  const calc = calculator(page, 'restaurant');
  for (const invalid of ['0', '-20', '']) {
    await calc.field('area').fill(invalid);
    await expect(calc.error).toBeVisible();
    await expect(calc.field('area')).toHaveAttribute('aria-invalid', 'true');
    await expect(calc.contact).not.toHaveAttribute('href');
  }
  await calc.form.getByRole('button', { name: 'Kira Anggaran' }).click();
  await expect(calc.field('area')).toBeFocused();

  await calc.field('location').selectOption('Semporna');
  await expect(calc.field('branch')).toHaveValue('semporna');
  for (const type of ['shop', 'other']) {
    await calc.field('type').selectOption(type);
    await expect(calc.field('area')).toBeHidden();
    await expect(calc.value).toHaveText('Minta sebut harga');
    await expect(calc.result).not.toContainText(/RM\s*\d/);
    const message = await whatsAppDraft(calc.contact, '60138525688');
    expect(message).toContain('Lokasi projek: Semporna');
    expect(message).not.toMatch(/RM\s*\d/);
  }
  await expect(page.getByText(/ini ialah anggaran keseluruhan projek/i)).toContainText('RM250,000');

  await expect(calc.form.locator('select[name="branch"]')).toHaveCount(0);
  await calc.field('location').selectOption('Kota Kinabalu');
  await calc.field('type').selectOption('hainanese');
  await calc.field('area').fill('1200');
  const hqDraft = await whatsAppDraft(calc.contact, '60168641233');
  expect(hqDraft).toContain('Anggaran renovasi: RM336,000.00');
  expect(hqDraft).toContain('Lokasi projek: Kota Kinabalu');
});

test('food court keeps the construction amount fixed for twelve stalls and computes monthly gross rent', async ({ page }) => {
  await page.goto(foodCourtPath);
  const calc = calculator(page, 'food-court');
  const construction = calc.result.getByText('RM1,200,000.00', { exact: true });
  const fullRent = calc.form.locator('[data-commercial-full-rent]');
  await expect(calc.field('occupiedStalls')).toHaveValue('12');
  await expect(calc.field('rentPerStall')).toHaveValue('3000');
  await expect(calc.result).toContainText('ANGGARAN PEMBINAAN · 12 GERAI');
  await expect(calc.value).toHaveText('RM36,000.00');

  for (const [occupied, gross] of [['6', 'RM18,000.00'], ['0', 'RM0.00'], ['12', 'RM36,000.00']]) {
    await calc.field('occupiedStalls').fill(occupied);
    await expect(calc.value).toHaveText(gross);
    await expect(construction).toBeVisible();
    await expect(fullRent).toContainText('RM36,000.00 sebulan');
  }

  await calc.field('rentPerStall').fill('2450.15');
  await calc.field('occupiedStalls').fill('6');
  await expect(calc.value).toHaveText('RM14,700.90');
  await expect(fullRent).toContainText('RM29,401.80 sebulan');
  await expect(calc.result).toContainText('sebelum perbelanjaan operasi');
  await expect(construction).toBeVisible();
});

test('food court invalid occupancy and rent suppress handoff until the estimate is valid again', async ({ page }) => {
  await page.goto(foodCourtPath);
  const calc = calculator(page, 'food-court');
  await calc.field('occupiedStalls').fill('13');
  await expect(calc.error).toContainText('0 hingga 12');
  await expect(calc.contact).not.toHaveAttribute('href');
  await expect(calc.result.getByText('RM1,200,000.00', { exact: true })).toBeVisible();
  await calc.field('occupiedStalls').fill('6');

  for (const invalidRent of ['-1', '1.001', '']) {
    await calc.field('rentPerStall').fill(invalidRent);
    await expect(calc.error).toBeVisible();
    await expect(calc.field('rentPerStall')).toHaveAttribute('aria-invalid', 'true');
    await expect(calc.contact).not.toHaveAttribute('href');
  }
  await calc.field('rentPerStall').fill('3000');
  await expect(calc.form.locator('select[name="branch"]')).toHaveCount(0);
  await calc.field('location').selectOption('Semporna');
  await expect(calc.error).toBeHidden();
  const message = await whatsAppDraft(calc.contact, '60138525688');
  expect(message).toContain('Anggaran pembinaan untuk 12 gerai: RM1,200,000.00');
  expect(message).toContain('Sewa kasar untuk senario ini: RM18,000.00 sebulan');
  expect(message).toContain('Sewa kasar pada penghunian penuh: RM36,000.00 sebulan');
});

test('both new service pages expose route-specific SEO, company schema and social images', async ({ page, request }) => {
  const titles = new Set();
  const images = new Set();
  for (const path of [restaurantPath, foodCourtPath]) {
    const route = routes.find((candidate) => candidate.path === path);
    const canonical = new URL(path, business.site).href;
    expect((await page.goto(path)).status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', route.description);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);

    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())['@graph'];
    expect(graph.find((item) => item['@type'] === 'Organization').name).toBe('Teraju Kinabalu (M) Sdn. Bhd.');
    expect(graph.find((item) => item['@type'] === 'Service')).toMatchObject({ url: canonical, areaServed: { name: 'Sabah' } });
    expect(graph.find((item) => item['@type'] === 'BreadcrumbList').itemListElement.at(-1).item).toBe(canonical);
    expect(await page.content()).not.toMatch(/\bEnterprise\b/i);

    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect((await request.head(new URL(image).pathname)).ok()).toBe(true);
    images.add(image);
    titles.add(await page.title());
  }
  expect(titles.size).toBe(2);
  expect(images.size).toBe(2);
});

test('Semporna branch cards consistently use the area pin and the Lot A27 address note', async ({ page }) => {
  await page.route('https://www.google.com/maps**', (route) => route.abort());
  for (const path of ['/hubungi', '/tentang-kami', '/liputan-sabah']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const semporna = page.locator('article').filter({ has: page.getByRole('heading', { name: 'Cawangan Semporna', exact: true }) });
    await expect(semporna.locator('address')).toHaveText('Lot A27, Lrg. 4, Taman Pelangi Type B Phase 9, 91308 Semporna, Sabah');
    await expect(semporna).toContainText('Pin menunjukkan kawasan Taman Pelangi. Hubungi cawangan untuk panduan ke Lot A27, Lorong 4.');
    const frame = new URL(await semporna.locator('iframe').getAttribute('src'));
    expect(frame.searchParams.get('q')).toBe('4.4547,118.5872');
    const directions = new URL(await semporna.locator('a[href^="https://www.google.com/maps/search/"]').getAttribute('href'));
    expect(directions.searchParams.get('query')).toBe('4.4547,118.5872');
    expect(await page.content()).not.toMatch(/\bEnterprise\b/i);
  }
});
