// Prerenders /work, every /work/<slug>, /experience, /toolkit and /contact to static HTML, and writes the sitemap.
// Runs after `vite build` (client, dist/) and `vite build --ssr` (dist-ssr/).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = join(import.meta.dirname, '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const { paths, render, metaFor } = await import(pathToFileURL(join(ssrDir, 'pages-ssr.js')).href)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const head = (m) =>
  [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${esc(m.url)}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="Bagas Setya Nugraha" />`,
    `<meta property="og:url" content="${esc(m.url)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:image" content="${esc(m.image)}" />`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="id_ID" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${esc(m.image)}" />`,
  ].join('\n    ')

const template = await readFile(join(dist, 'pages.html'), 'utf8')
for (const marker of ['<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(marker)) throw new Error(`pages.html is missing ${marker}`)
}

const written = []
for (const path of paths) {
  const html = template.replace('<!--app-head-->', head(metaFor(path))).replace('<!--app-html-->', render(path))
  // Both /work/x (served from work/x.html) and /work/x/ (work/x/index.html) answer 200 on GitHub Pages.
  for (const file of [`${path.slice(1)}.html`, `${path.slice(1)}/index.html`]) {
    const out = join(dist, file)
    await mkdir(dirname(out), { recursive: true })
    await writeFile(out, html)
  }
  written.push(path)
}

const today = new Date().toISOString().slice(0, 10)
const urls = ['/', ...paths]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>https://bagasee.github.io${u === '/' ? '/' : u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
await rm(ssrDir, { recursive: true, force: true })
// The shell is only a template; every real page has its own file now.
await rm(join(dist, 'pages.html'), { force: true })
console.log(`prerendered ${written.length} pages: ${written.join(', ')}`)
