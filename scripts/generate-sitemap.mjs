import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Emits sitemap.xml from the project data, so a new case study cannot be
 * added without also being listed. Runs as part of `npm run build`; the
 * output goes to `public/` and is copied into `dist/` by Vite.
 */

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')

const readConst = (source, name) => {
  const match = source.match(new RegExp(`${name}:\\s*'([^']+)'`))
  return match?.[1]
}

const siteSource = readFileSync(resolve(root, 'src/data/site.ts'), 'utf8')
const origin = readConst(siteSource, 'url') ?? 'https://example.com'

const projectsSource = readFileSync(resolve(root, 'src/data/projects.ts'), 'utf8')
const slugs = [...projectsSource.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])

const today = new Date().toISOString().slice(0, 10)

const urls = [
  { loc: `${origin}/`, priority: '1.0', changefreq: 'monthly' },
  ...slugs.map((slug) => ({
    loc: `${origin}/projects/${slug}`,
    priority: '0.8',
    changefreq: 'yearly',
  })),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

mkdirSync(resolve(root, 'public'), { recursive: true })
writeFileSync(resolve(root, 'public/sitemap.xml'), xml)

console.log(`sitemap.xml — ${urls.length} urls`)
