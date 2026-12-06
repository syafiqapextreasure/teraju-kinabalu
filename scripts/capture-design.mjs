import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const project = fileURLToPath(new URL('../', import.meta.url));
const workspace = fileURLToPath(new URL('../../', import.meta.url));
const round = process.argv[2] ?? 'round-1';
const base = new URL(process.argv[3] ?? 'http://127.0.0.1:4173');
if (!/^round-[1-9]\d*$/.test(round)) throw new Error('Pass a round name such as round-1.');

const output = join(project, 'qa', round);
const references = join(workspace, 'outputs');
const manifest = JSON.parse((await readFile(join(workspace, 'work', 'v5-site-pages.json'), 'utf8')).replace(/^\uFEFF/, ''));
const additionalPages = new Set(['00', '02', '12', '14']);
const mobileViewport = { width: 390, height: 844 };
const additionalViewports = [{ width: 768, height: 1024 }, { width: 1920, height: 1080 }];
await mkdir(output, { recursive: true });

const installedEdge = [
  process.env['ProgramFiles(x86)'],
  process.env.ProgramFiles,
].filter(Boolean).map((folder) => join(folder, 'Microsoft', 'Edge', 'Application', 'msedge.exe')).find(existsSync);
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || installedEdge;
const browser = await chromium.launch({ headless: true, executablePath });

async function screenshot(context, route, viewport, filename) {
  const page = await context.newPage();
  try {
    await page.setViewportSize(viewport);
    const response = await page.goto(new URL(route, base).href, { waitUntil: 'domcontentloaded' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(async (image) => {
        image.loading = 'eager';
        await image.decode().catch(() => {});
      }));
    });
    const measurements = await page.evaluate(() => {
      const bounds = (query) => {
        const item = document.querySelector(query);
        if (!item) return null;
        const { y, width, height } = item.getBoundingClientRect();
        const { fontSize, fontFamily } = getComputedStyle(item);
        return { y, width, height, fontSize, fontFamily };
      };
      return {
        width: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
        hero: bounds('main .hero'),
        heading: bounds('h1'),
        calculator: bounds('#kalkulator'),
        estimate: bounds('.estimate-value'),
        imagesMissing: [...document.images].filter((image) => !image.naturalWidth).map((image) => image.getAttribute('src')),
      };
    });
    await page.screenshot({ path: join(output, filename), fullPage: true, animations: 'disabled' });
    return { filename, viewport, status: response?.status(), ...measurements };
  } finally {
    await page.close();
  }
}

async function compare(reference, capture, filename) {
  const [ref, web] = await Promise.all([sharp(reference).metadata(), sharp(capture).metadata()]);
  await sharp({ create: { width: ref.width + web.width + 12, height: Math.max(ref.height, web.height), channels: 3, background: '#e0d6c6' } })
    .composite([{ input: reference, left: 0, top: 0 }, { input: capture, left: ref.width + 12, top: 0 }])
    .png()
    .toFile(join(output, filename));
}

async function montage(entries) {
  const columns = 4;
  const frame = { width: 390, height: 580 };
  const captionSpace = 10;
  const tiles = await Promise.all(entries.map(async ({ comparison }, index) => ({
    input: await sharp(join(output, comparison)).resize(frame.width - captionSpace, frame.height - captionSpace, { fit: 'inside', withoutEnlargement: true }).png().toBuffer(),
    left: index % columns * frame.width,
    top: Math.floor(index / columns) * frame.height,
  })));
  await sharp({ create: { width: columns * frame.width, height: Math.ceil(entries.length / columns) * frame.height, channels: 3, background: '#f8f3e9' } })
    .composite(tiles)
    .png()
    .toFile(join(output, 'montage.png'));
}

const results = [];
try {
  const context = await browser.newContext({ viewport: { width: 1024, height: 1536 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  await context.route('**/*', (route) => {
    const resource = new URL(route.request().url());
    return resource.origin === base.origin || resource.protocol === 'data:' ? route.continue() : route.abort();
  });

  for (const { id, route, asset } of manifest) {
    const reference = join(references, asset);
    const { width, height } = await sharp(reference).metadata();
    const comparison = `${id}-comparison.png`;
    const desktop = await screenshot(context, route, { width, height }, `${id}-web-${width}.png`);
    await compare(reference, join(output, desktop.filename), comparison);
    results.push({ id, route, asset, comparison, desktop, additional: [] });
    console.log(`${id} ${route} ${desktop.status} ${desktop.width}×${desktop.height}`);
  }

  for (const entry of results) {
    const viewports = additionalPages.has(entry.id) ? [mobileViewport, ...additionalViewports] : [mobileViewport];
    if (entry.id === '00') viewports.push({ width: 2560, height: 1440 });
    for (const viewport of viewports) {
      entry.additional.push(await screenshot(context, entry.route, viewport, `${entry.id}-web-${viewport.width}.png`));
    }
  }
  await montage(results);
} finally {
  await browser.close();
  await writeFile(join(output, 'capture.json'), JSON.stringify(results, null, 2));
}

const index = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Teraju Kinabalu ${round} design comparisons</title>
<style>body{font:16px/1.5 system-ui;margin:2rem;color:#061d49;background:#fbf7ee}a{color:#061d49}img{max-width:100%;height:auto}ul{padding-left:1.4rem}li{margin-bottom:.6rem}</style>
<h1>Teraju Kinabalu ${round} design comparisons</h1>
<p>Each comparison places the approved mockup on the left and the website on the right. Both use the approved mockup’s width.</p>
<ol>${results.map(({ id, route, desktop, comparison, additional }) => `<li><a href="${comparison}">${route}</a> · <a href="${desktop.filename}">${desktop.viewport.width}px</a>${additional.map((capture) => ` · <a href="${capture.filename}">${capture.viewport.width}px</a>`).join('')}</li>`).join('')}</ol>
<a href="montage.png"><img src="montage.png" alt="Montage of 17 side-by-side comparisons in route order"></a>`;
await writeFile(join(output, 'index.html'), index);
