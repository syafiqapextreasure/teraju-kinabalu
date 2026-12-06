import { createServer } from 'node:http';
import { access, readFile } from 'node:fs/promises';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { routes } from '../src/data.mjs';
import { build, previewHeaders } from './build.mjs';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};
const pagePaths = new Set(routes.map(({ path }) => path));
const host = '127.0.0.1';
const port = Number(process.env.PORT || 4173);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer from 1 to 65535.');

try {
  await access(join(root, 'index.html'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  await build();
}

function canonicalPath(path) {
  const withoutSlash = path.replace(/\/+$/, '') || '/';
  const withoutIndex = withoutSlash.replace(/\/index\.html$/, '') || '/';
  return withoutIndex.replace(/\.html$/, '');
}

function readOutput(file) {
  return readFile(file).catch((error) => {
    if (['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code)) return null;
    throw error;
  });
}

function assetFile(path) {
  if (!['/robots.txt', '/sitemap.xml'].includes(path) && !/^\/(?:assets|css|js)\//.test(path)) return null;
  const file = resolve(root, path.slice(1));
  const child = relative(root, file);
  if (!child || child === '..' || child.startsWith(`..${sep}`) || isAbsolute(child)) return null;
  return Object.hasOwn(mime, extname(file)) ? file : null;
}

const server = createServer(async (request, response) => {
  try {
    for (const [key, value] of Object.entries(await previewHeaders())) response.setHeader(key, value);
    const head = request.method === 'HEAD';
    if (request.method !== 'GET' && !head) {
      response.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': mime['.txt'] });
      response.end('Kaedah permintaan tidak disokong.');
      return;
    }

    const url = new URL(request.url, 'http://localhost');
    let path;
    try {
      path = decodeURIComponent(url.pathname);
    } catch {
      response.writeHead(400, { 'Content-Type': mime['.txt'] });
      response.end(head ? undefined : 'URL tidak sah.');
      return;
    }
    if (/[\\\0]/.test(path)) {
      response.writeHead(400, { 'Content-Type': mime['.txt'] });
      response.end(head ? undefined : 'URL tidak sah.');
      return;
    }

    const clean = canonicalPath(path);
    const retired = {'/servis/sokongan':'/servis', '/servis/partition-siling':'/servis/siling'};
    if (retired[clean]) {
      response.writeHead(301, { Location: retired[clean] + url.search });
      response.end();
      return;
    }
    if (pagePaths.has(clean) && url.pathname !== clean) {
      response.writeHead(308, { Location: clean + url.search });
      response.end();
      return;
    }

    const page = pagePaths.has(path);
    const file = page ? join(root, path.slice(1), 'index.html') : assetFile(path);
    const content = file ? await readOutput(file) : null;
    if (content === null) {
      const body = await readFile(join(root, '404.html'));
      response.writeHead(404, { 'Content-Type': mime['.html'], 'Content-Length': body.length, 'Cache-Control': 'no-cache' });
      response.end(head ? undefined : body);
      return;
    }

    response.writeHead(200, {
      'Content-Type': mime[extname(file)],
      'Content-Length': content.length,
      'Cache-Control': page || ['/robots.txt', '/sitemap.xml'].includes(path) ? 'no-cache' : 'public, max-age=3600',
    });
    response.end(head ? undefined : content);
  } catch (error) {
    console.error(error);
    if (!response.headersSent) response.writeHead(500, { 'Content-Type': mime['.txt'] });
    response.end(request.method === 'HEAD' ? undefined : 'Ralat semasa memuatkan laman.');
  }
});

server.listen(port, host, () => console.log(`Teraju Kinabalu preview at http://${host}:${port}`));
