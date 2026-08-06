import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Emits the 1200×630 Open Graph card as an SVG.
 *
 * SVG rather than PNG because generating a raster would mean adding a headless
 * browser or a canvas library to the build for one static image. Note that
 * X/Twitter and some chat clients will not render an SVG card — run this
 * through any SVG-to-PNG converter and save the result as `public/og.png`
 * before launch if those previews matter.
 */

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')

const siteSource = readFileSync(resolve(root, 'src/data/site.ts'), 'utf8')
const readConst = (name) => siteSource.match(new RegExp(`${name}:\\s*'([^']+)'`))?.[1] ?? ''

const name = readConst('name')
const role = readConst('role')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="76%" cy="34%" r="52%">
      <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#4f46e5" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#818cf8" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#818cf8" stop-opacity="0.15" />
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="#0B0B0C" />
  <rect width="1200" height="630" fill="url(#glow)" />

  <circle cx="915" cy="300" r="128" fill="none" stroke="url(#ring)" stroke-width="1.5" />
  <circle cx="915" cy="300" r="176" fill="none" stroke="#818cf8" stroke-opacity="0.2" stroke-width="1" />
  <circle cx="915" cy="300" r="46" fill="#818cf8" fill-opacity="0.9" />

  <text x="88" y="184" fill="#8A8A93" font-family="Geist, Inter, system-ui, sans-serif"
        font-size="22" font-weight="500" letter-spacing="4">${role.toUpperCase()}</text>

  <text x="88" y="288" fill="#FAFAFA" font-family="Geist, Inter, system-ui, sans-serif"
        font-size="68" font-weight="500" letter-spacing="-2.2">Building AI systems</text>
  <text x="88" y="368" fill="#FAFAFA" font-family="Geist, Inter, system-ui, sans-serif"
        font-size="68" font-weight="500" letter-spacing="-2.2">that solve</text>
  <text x="88" y="448" fill="#818CF8" font-family="Geist, Inter, system-ui, sans-serif"
        font-size="68" font-weight="500" letter-spacing="-2.2">real-world problems.</text>

  <line x1="88" y1="524" x2="1112" y2="524" stroke="#FFFFFF" stroke-opacity="0.09" />
  <text x="88" y="566" fill="#FAFAFA" font-family="Geist, Inter, system-ui, sans-serif"
        font-size="26" font-weight="500">${name}</text>
  <text x="1112" y="566" fill="#8A8A93" text-anchor="end"
        font-family="Geist, Inter, system-ui, sans-serif" font-size="20">Production-ready GenAI &amp; AI agents</text>
</svg>
`

mkdirSync(resolve(root, 'public'), { recursive: true })
writeFileSync(resolve(root, 'public/og.svg'), svg)

console.log('og.svg — 1200x630')
