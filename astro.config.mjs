import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import revision from './src/config/revision-sitemap.json' with { type: 'json' };
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { SITE_URL } from './src/config/site.ts';

const dates = new Map();
// El primer commit visible en un checkout superficial no demuestra qué archivos cambió.
const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], {encoding:'utf8'}).trim() === 'true';
const history = execFileSync('git', ['log', '--boundary', '--format=%x00%H %cI', '--name-only', '--', 'src/pages', 'src/content'], { encoding: 'utf8' });
const boundaries = shallow
  ? new Set(readFileSync(execFileSync('git', ['rev-parse','--git-path','shallow'], {encoding:'utf8'}).trim(), 'utf8').trim().split(/\s+/))
  : new Set();
for (const change of history.split('\0')) {
  const [header, ...files] = change.trim().split(/\n+/);
  const [commit, date] = header.split(' ');
  if (boundaries.has(commit)) continue;
  for (const file of files) if (!dates.has(file)) dates.set(file, date);
}

function lastModified(url) {
  const route = new URL(url).pathname.replace(/^\/|\/$/g, '');
  const [section, slug] = route.split('/');
  const sources = [
    'src/pages/' + (route || 'index') + '.astro',
    `src/pages/${route}/index.astro`,
    'src/content/' + section + '/' + slug + (section === 'blog' ? '.mdx' : '.md'),
  ];
  for (const source of sources) {
    if (!existsSync(source)) continue;
    const digest = revision.fuentes[source];
    let date = dates.get(source);
    if (digest && createHash('sha256').update(readFileSync(source)).digest('hex') === digest) {
      // La revisión integral modificó de forma sustancial cada página de este inventario.
      if (!date || date.slice(0,10) < revision.fecha) date = revision.fecha;
    }
    if (date || digest) return date;
  }
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: (file) => file.endsWith('.js') ? false : undefined } },
  integrations: [mdx(), sitemap({
    filter: (url) => new URL(url).pathname !== '/404/',
    serialize: (item) => ({ ...item, lastmod: lastModified(item.url) }),
  })],
});
