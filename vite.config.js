import { defineConfig } from 'vite';
import { glob } from 'glob';
import SortCss from 'postcss-sort-media-queries';
import { fileURLToPath } from 'node:url';
import { relative, resolve } from 'node:path';
import { readFileSync } from 'node:fs';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const sourceRoot = resolve(projectRoot, 'src');

// <load src="partials/en/header.html" page="catalog" /> → вміст файлу,
// де {{page}} замінено значенням атрибута (невідомі {{…}} → порожньо).
const LOAD_TAG = /<load\s+src="([^"]+)"([^>]*?)\/?>/g;
const injectPartials = html =>
  html.replace(LOAD_TAG, (_, src, attrs) => {
    const params = Object.fromEntries(
      [...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [
        key,
        value,
      ])
    );
    const partial = readFileSync(resolve(sourceRoot, src), 'utf-8');
    return injectPartials(
      partial.replace(/\{\{([\w-]+)\}\}/g, (__, key) => params[key] ?? '')
    );
  });

const htmlPartials = () => ({
  name: 'html-partials',
  transformIndexHtml: { order: 'pre', handler: injectPartials },
  handleHotUpdate({ file, server }) {
    if (file.includes('/partials/')) server.ws.send({ type: 'full-reload' });
  },
});

export default defineConfig(({ command }) => {
  return {
    // base для GitHub Pages береться з назви репозиторію під час деплою;
    // локально (без GITHUB_REPOSITORY) — '/'
    base: process.env.GITHUB_REPOSITORY
      ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
      : '/',
    // define: {
    //   [command === 'serve' ? 'global' : '_global']: {},
    // },
    define: {
      global: 'globalThis',
    },
    root: sourceRoot,
    build: {
      sourcemap: true,
      rollupOptions: {
        // src/*.html (EN) і src/ua/*.html (UA); partials/ не є сторінками
        input: glob.sync(['*.html', 'ua/*.html'], {
          cwd: sourceRoot,
          absolute: true,
        }),
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              return 'vendor';
            }
          },
          entryFileNames: '[name].js',
          assetFileNames: assetInfo => {
            if (assetInfo.name && assetInfo.name.endsWith('.html')) {
              // keep ua/*.html in its folder instead of flattening into dist/
              const [original] = assetInfo.originalFileNames ?? [];
              return original
                ? relative(sourceRoot, resolve(sourceRoot, original))
                : '[name].[ext]';
            }
            return 'assets/[name]-[hash][extname]';
          },
        },
      },
      outDir: '../dist',
      emptyOutDir: true,
    },
    plugins: [
      htmlPartials(),
      SortCss({
        sort: 'mobile-first',
      }),
    ],
  };
});
