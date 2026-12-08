import { expect, test } from '@playwright/test';

const tilesPath = '/servis/tiles-marble-granite';
const plumbingPath = '/servis/paip-pam-tangki';

test('material buttons switch tile area and skirting length estimates', async ({ page }) => {
  await page.goto(tilesPath);
  const form = page.locator('[data-calculator="tiles"]');
  const variant = form.locator('[name="variant"]');
  const unit = form.locator('[name="unit"]');
  const quantity = form.locator('[name="quantity"]');
  const result = form.locator('.estimate-value');

  await expect(result).toHaveText('RM2,250.00 – RM3,500.00');
  await expect(form.locator('.estimate-notes')).toContainText('upah pemasangan sahaja');

  for (const [id, expected] of [
    ['tiles-standard', 'RM450.00 – RM700.00'],
    ['tiles-large', 'RM600.00 – RM900.00'],
    ['marble', 'RM1,000.00 – RM1,600.00'],
    ['granite', 'RM1,000.00 – RM1,800.00'],
  ]) {
    const choice = page.locator('[data-select-variant="' + id + '"]');
    await choice.click();
    await expect(choice).toHaveAttribute('aria-pressed', 'true');
    await expect(variant).toHaveValue(id);
    await quantity.fill('100');
    await expect(result).toHaveText(expected);
  }

  await unit.selectOption('m2');
  await quantity.fill('9.290304');
  await expect(result).toHaveText('RM1,000.00 – RM1,800.00');

  await page.locator('[data-select-variant="tile-skirting"]').click();
  await expect(unit.locator('option')).toHaveText(['kaki panjang', 'm']);
  await expect(unit).toHaveValue('ft');
  await expect(form.locator('[data-quantity-label]')).toHaveText('Panjang');
  await unit.selectOption('m');
  await quantity.fill('30.48');
  await expect(result).toHaveText('RM500.00 – RM800.00');

  await variant.selectOption('tiles-standard');
  await expect(unit).toHaveValue('sqft');
  await expect(form.locator('[data-quantity-label]')).toHaveText('Keluasan');
});

test('plumbing rate table drives the calculator and invalid counts disable enquiry', async ({ page }) => {
  await page.goto(plumbingPath);
  const form = page.locator('[data-calculator="plumbing"]');
  const quantity = form.locator('[name="quantity"]');
  const result = form.locator('.estimate-value');
  const whatsapp = form.locator('.estimate-whatsapp');

  await expect(result).toHaveText('RM80.00 – RM180.00');
  await expect(page.locator('.rates-table tbody tr')).toHaveCount(7);
  for (const [id, rate, expected] of [
    ['pipe-leak', 'RM80–180', 'RM160.00 – RM360.00'],
    ['pipe-new', 'RM150–350', 'RM300.00 – RM700.00'],
    ['pump-install', 'RM200–450', 'RM400.00 – RM900.00'],
    ['tank-install', 'RM400–850', 'RM800.00 – RM1,700.00'],
    ['tank-pump', 'RM550–1,000', 'RM1,100.00 – RM2,000.00'],
    ['tank-float', 'RM120–250', 'RM240.00 – RM500.00'],
    ['site-inspection', 'RM50–80', 'RM100.00 – RM160.00'],
  ]) {
    const choice = page.locator('[data-select-variant="' + id + '"]');
    await expect(choice.locator('xpath=ancestor::tr')).toContainText(rate);
    await choice.click();
    await expect(form.locator('[name="variant"]')).toHaveValue(id);
    await quantity.fill('2');
    await expect(result).toHaveText(expected);
  }

  await quantity.fill('1.5');
  await expect(quantity).toHaveAttribute('aria-invalid', 'true');
  await expect(form.locator('.field-error')).toContainText('nombor bulat positif');
  await expect(whatsapp).not.toHaveAttribute('href');
  await quantity.fill('1');
  await expect(result).toHaveText('RM50.00 – RM80.00');
  await expect(whatsapp).toHaveAttribute('href', /^https:\/\/wa\.me\//);
});

for (const path of [tilesPath, plumbingPath]) {
  test(path + ' keeps the page within the mobile viewport and shows the company registration', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    const response = await page.goto(path);
    expect(response.status()).toBe(200);
    await expect(page.locator('footer .company-registration')).toHaveText('Company Registration No: 381365-U');
    await expect(page.locator('[data-calculator]')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });
}
