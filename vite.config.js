import { defineConfig } from 'vite';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const SRC = resolve(__dirname, 'src');

// Tiny include plugin:  <!--#include "partials/header.html"-->
const include = () => ({
  name: 'do-html-include',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html.replace(/<!--#include "([^"]+)"-->/g, (_, f) => readFileSync(join(SRC, f), 'utf8')),
  },
  handleHotUpdate({ file, server }) {
    if (file.endsWith('.html') && file.includes('/partials/')) server.ws.send({ type: 'full-reload' });
  },
});

// Every .html in src/ is a page (index.html is the untouched v4 reference mock-up).
const pages = Object.fromEntries(
  readdirSync(SRC).filter((f) => f.endsWith('.html')).map((f) => [f.replace('.html', ''), join(SRC, f)])
);

export default defineConfig({
  root: 'src',
  plugins: [include()],
  build: { outDir: '../dist', emptyOutDir: true, rollupOptions: { input: pages } },
});
