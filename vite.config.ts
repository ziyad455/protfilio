import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import { getPageSeo, publicPaths } from './src/lib/pageSeo';

const seoBlock = /<!-- page-seo:start -->[\s\S]*?<!-- page-seo:end -->/;
const escapeHtml = (value: string) => value.replace(/[&<>"]/g, (character) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character] ?? character,
);

const applySeo = (html: string, pathname: string) => {
  if (!seoBlock.test(html)) throw new Error('Missing page SEO markers in index.html');

  const { title, canonicalUrl, properties, names, schema } = getPageSeo(pathname);
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    ...Object.entries(properties).map(([key, value]) =>
      `<meta property="${key}" content="${escapeHtml(value)}" />`,
    ),
    ...Object.entries(names).map(([key, value]) =>
      `<meta name="${key}" content="${escapeHtml(value)}" />`,
    ),
  ];

  if (schema) {
    const json = JSON.stringify(schema).replace(/</g, '\\u003c');
    tags.push(`<script id="seo-structured-data" type="application/ld+json">${json}</script>`);
  }

  return html.replace(seoBlock, () => ['<!-- page-seo:start -->', ...tags, '<!-- page-seo:end -->'].join('\n    '));
};

const publicPageSeo = (): Plugin => ({
  name: 'public-page-seo',
  transformIndexHtml(html, context) {
    return applySeo(html, context.server ? new URL(context.originalUrl ?? '/', 'http://localhost').pathname : '/');
  },
  async writeBundle({ dir }) {
    if (!dir) throw new Error('Missing output directory for public pages');
    const html = await readFile(resolve(dir, 'index.html'), 'utf8');
    await Promise.all(publicPaths.filter((path) => path !== '/').map(async (path) => {
      const output = resolve(dir, '_pages', `.${path}.html`);
      await mkdir(dirname(output), { recursive: true });
      await writeFile(output, applySeo(html, path));
    }));
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), publicPageSeo()],
});
