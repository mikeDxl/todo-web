import express from 'express';
import { join } from 'node:path';
import { existsSync } from 'node:fs';

// SSR de Angular (Angular 17+ / paquete SSR)
import { CommonEngine } from '@angular/ssr/node';
import bootstrap from './main.server';

export function app(): express.Express {
  const server = express();

  // Carpeta de salida del build del navegador.
  const distFolder = join(process.cwd(), 'dist/todo-web/browser');
  const indexHtml =
    existsSync(join(distFolder, 'index.original.html'))
      ? join(distFolder, 'index.original.html')
      : existsSync(join(distFolder, 'index.html'))
        ? join(distFolder, 'index.html')
        : join(distFolder, 'index.csr.html');

  const engine = new CommonEngine();

  // Archivos estaticos.
  server.get(/\.(?:js|css|png|jpg|jpeg|gif|svg|ico|woff2?)$/, express.static(distFolder, { maxAge: '1y' }));

  // SSR para cualquier ruta (incluye /tasks).
  server.get(/.*/, async (req, res, next) => {
    try {
      const html = await engine.render({
        bootstrap,
        documentFilePath: indexHtml,
        url: req.originalUrl,
        publicPath: distFolder,
        providers: [
          { provide: 'REQUEST', useValue: req },
          { provide: 'RESPONSE', useValue: res },
        ],
      });

      res.send(html);
    } catch (err) {
      next(err);
    }
  });

  return server;
}

function run(): void {
  const port = Number(process.env['PORT'] ?? 4000);
  const host = process.env['HOST'] ?? '0.0.0.0';

  const server = app();
  server.listen(port, host, () => {
    console.log(`Node Express server listening on http://${host}:${port}`);
  });
}

run();
