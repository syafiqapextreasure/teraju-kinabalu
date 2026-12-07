import {test,expect} from '@playwright/test';
test('painting rates, surface units, validation and enquiry handoff',async({page})=>{
 await page.goto('/servis/mengecat');
 const form=page.locator('[data-calculator="painting"]');
 const result=form.locator('.estimate-value');
 for(const [variant,value] of [['dulux-interior','RM4,000.00'],['dulux-exterior','RM5,200.00'],['nippon-interior','RM3,500.00'],['nippon-exterior','RM4,700.00']]){
  await form.locator('[name="variant"]').selectOption(variant);
  await expect(result).toHaveText(value);
 }
 await page.locator('[data-select-variant="nippon-interior"]').click();
 await form.locator('[name="quantity"]').fill('200');
 await expect(result).toHaveText('RM700.00');
 await form.locator('[name="unit"]').selectOption('m2');
 await form.locator('[name="quantity"]').fill('18.580608');
 await expect(result).toHaveText('RM700.00');
 await form.locator('[name="location"]').selectOption('Semporna');
 const link=await form.locator('.estimate-whatsapp').getAttribute('href');
 expect(link).toContain('60138525688');
 expect(decodeURIComponent(link)).toContain('Nippon Paint');
 await expect(form).toContainText('bukan keluasan lantai');
 await form.locator('[name="quantity"]').fill('0');
 await expect(form.locator('.field-error')).toBeVisible();
 await expect(form.locator('.estimate-whatsapp')).not.toHaveAttribute('href');
 await form.locator('[name="quantity"]').fill('18.580608');
 await form.locator('.estimate-form-link').click();
 await expect(page.locator('[name="service"]')).toHaveValue('Mengecat & Repainting');
 await expect(page.locator('.estimate-import')).toContainText('RM700.00');
});
test('painting page fits phone, tablet and large desktops',async({page})=>{
 for(const width of [360,768,1440,2560]){
  await page.setViewportSize({width,height:1000});await page.goto('/servis/mengecat');
  await expect(page.getByRole('heading',{name:'Jenama Cat & Pilihan Kadar'})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  for(const image of await page.locator('main img').all())await image.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>[...document.querySelectorAll('main img')].every(img=>img.complete&&img.naturalWidth>0));
  if(!process.env.PLAYWRIGHT_BASE_URL)await page.screenshot({path:`qa/painting-${width}.png`,fullPage:true});
 }
});
