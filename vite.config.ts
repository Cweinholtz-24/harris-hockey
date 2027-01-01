import { existsSync } from 'node:fs';
import { Readable } from 'node:stream';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Runs the files in api/ during `npm run dev`, the way Vercel runs them when the site is live. */
function localApi(): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      Object.assign(process.env, { ...loadEnv('development', process.cwd(), ''), ...process.env });
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url ?? '/', `http://${req.headers.host}`);
        if (!/^\/api\/[a-z/]+$/.test(url.pathname)) return next();
        const file = `${url.pathname}.ts`;
        if (!existsSync(process.cwd() + file)) return next();
        const handler = (await server.ssrLoadModule(file))[req.method ?? 'GET'];
        if (!handler) {
          res.statusCode = 405;
          return res.end();
        }
        const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
        const response: Response = await handler(new Request(url, {
          method: req.method,
          headers: req.headers as Record<string, string>,
          ...(hasBody && { body: Readable.toWeb(req) as ReadableStream, duplex: 'half' }),
        } as RequestInit));
        res.statusCode = response.status;
        response.headers.forEach((value, name) => res.setHeader(name, value));
        res.end(Buffer.from(await response.arrayBuffer()));
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), localApi()],
  server: {
    port: 3000,
    open: true
  }
});
