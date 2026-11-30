import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getRequestListener } from '@hono/node-server';
import { createApiApp } from './src/api/app';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

async function startServer() {
  const apiApp = createApiApp();
  const honoListener = getRequestListener(apiApp.fetch);

  let viteMiddleware: ((req: http.IncomingMessage, res: http.ServerResponse, next: () => void) => void) | null =
    null;

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    viteMiddleware = vite.middlewares;
  }

  const distDir = path.resolve(__dirname, 'dist');

  const server = http.createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0];

    // Route all /api/* requests through HonoJS
    if (urlPath === '/api' || urlPath.startsWith('/api/')) {
      return honoListener(req, res);
    }

    if (viteMiddleware) {
      return viteMiddleware(req, res, () => {
        res.statusCode = 404;
        res.end('Not Found');
      });
    }

    // Production static file serving from dist/
    const safeRelative = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    const candidate = path.resolve(distDir, safeRelative);
    const isInsideDist = candidate.startsWith(distDir);
    const filePath =
      isInsideDist && fs.existsSync(candidate) && fs.statSync(candidate).isFile()
        ? candidate
        : path.join(distDir, 'index.html');

    const ext = path.extname(filePath).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
    fs.createReadStream(filePath).pipe(res);
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`High Garden Rooftop (HonoJS) running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start High Garden server:', err);
  process.exit(1);
});
