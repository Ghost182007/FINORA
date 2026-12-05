import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, relative, isAbsolute, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json'
};

http.createServer(async (req, res) => {
  try {
    const pathname = new URL(
      req.url, 'http://localhost'
    ).pathname;

    const file = resolve(
      root,
      '.' + (pathname === '/' ? '/index.html' : pathname)
    );

    const rel = relative(root, file);

    if (
      rel === '..' ||
      rel.startsWith('..' + sep) ||
      isAbsolute(rel) ||
      !types[extname(file)]
    ) {
      res.writeHead(404).end('Not found');
      return;
    }

    const content = await readFile(file);

    res.writeHead(200, {
      'Content-Type': types[extname(file)]
    });

    res.end(content);

  } catch {
    res.writeHead(404).end('Not found');
  }

}).listen(5173, '127.0.0.1', () => {
  console.log('Finora: http://127.0.0.1:5173/');
});