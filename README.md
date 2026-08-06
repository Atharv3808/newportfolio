# atharvshinde.vercel.app

Portfolio for Atharv Shinde — AI Engineer. Built to read as a product site rather than a résumé.

React 19 · Vite · TypeScript (strict) · Tailwind v4 · Framer Motion · React Three Fiber

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # generates SEO assets, type-checks, then bundles
npm run preview    # serve the production build
npm run typecheck
npm run lint
```

---

## Content

Everything personal lives in `src/data/`. No component hardcodes a name, URL, or
address.

| File | Contents |
| --- | --- |
| `site.ts` | Name, role, email, location, resume path, nav links, socials |
| `experience.ts` | Roles, education, headline metrics, achievements |
| `projects.ts` | The three projects and their detail pages |
| `skills.ts` | Skill groups, the AI-expertise node graph, certifications |
| `github.ts` | Profile, featured repos, live profile-stats fetch |
| `writing.ts` | Blog posts and testimonials — both intentionally empty |

### What is deliberately absent

The content types make `metrics`, `architecture`, and `caseStudy` **optional** on
a project, and `stars` / `forks` optional on a repository. That is not laziness —
those are exactly the fields that get fabricated when a schema demands them.
Every component omits its block when the data is missing, so adding real numbers
later is purely additive and nothing on the page is currently made up.

Concretely:

- **No project metrics.** No latency, accuracy, or throughput figures were
  supplied, so the case study pages show the stack where the metrics grid would
  go. The two real figures that exist — 70% processing time reduction, 20+ APIs
  integrated — are career-level and live in the About section, not attached to
  any single project.
- **No repository URLs.** Both repos are on `github.com/Atharv3808` but the exact
  slugs are unknown, so the per-project GitHub buttons stay hidden and the
  featured cards link to the profile. Set `links.github` in `projects.ts` and
  `href` in `github.ts` to turn them on.
- **No contribution heatmap.** GitHub only exposes contribution history through
  its authenticated GraphQL API, which a static site cannot call without shipping
  a token to the browser. A heatmap built from anything else is a picture of
  invented numbers. The section instead fetches the real public repo and follower
  counts at runtime, unauthenticated, and simply omits them if the request fails.
- **No testimonials, no blog posts.** Both arrays in `writing.ts` are empty and
  both sections return `null`, so the page has no hollow "coming soon" panels.
  Add an entry and the section appears, already wired and styled.
- **No portrait.** `public/portrait.jpg` is not shipped. The About section renders
  a designed frame with the initials; the `<img>` hides itself on error, so
  nothing breaks. Drop in roughly 800×1000 to replace it.

### Contact form

There is no backend. On submit the form composes a `mailto:` and hands off to the
visitor's mail client — chosen over a fake success state, which would silently
drop messages. To wire up a real endpoint, replace the body of `onSubmit` in
`src/components/ui/ContactForm.tsx` with a `fetch`; the Zod schema and error
handling already work.

---

## Design system

Tokens are defined once in `src/styles/globals.css` and consumed as Tailwind
utilities. Components reference semantic names (`bg-bg-elevated`,
`text-text-secondary`, `border-hairline`) rather than raw values, which is what
lets a single class respond to the light/dark switch.

- **Colour** — pure white / near-black `#0B0B0C`, one accent (indigo). Change
  `--accent-*` in `:root` and the whole site follows.
- **Type** — self-hosted variable Geist, latin subset (29 kB). Display sizes are
  fluid `clamp()` so headlines scale without breakpoint stepping.
- **Spacing** — Tailwind's 4px base used in even steps, i.e. an 8px grid.
- **Radius** — 18 / 22 / 28px band.
- **Motion** — every duration and easing curve comes from `src/lib/motion.ts`,
  so the whole site moves with one personality: 200–600ms, eased out, no bounce.

**Theme** is resolved before first paint by an inline script in `index.html`, so
there is no flash. It mirrors the logic in `src/context/ThemeProvider.tsx` — keep
the two in sync.

**Sound** is off by default, toggled in the navbar, persisted to `localStorage`,
and silenced under `prefers-reduced-motion`. Sounds are synthesised with the Web
Audio API (`src/lib/AudioManager.ts`) rather than loaded as files — five short
blips would be ~40 kB of audio that most visitors never enable.

---

## The 3D scene

A glass sphere with an energy core, rendered with React Three Fiber. It is
decorative: `aria-hidden`, carrying nothing that is not also in the DOM.

**It does not load on most devices, and that is deliberate.** The WebGL runtime is
~270 kB gzipped — a lot to spend on a background — so `src/lib/deviceTier.ts` only
allows it on a pointer-driven machine with cores and memory to spare.
Coarse-pointer devices, low-memory machines, anyone on Data Saver, anyone with
`prefers-reduced-motion`, and anyone without WebGL get a CSS composition built
from the same tokens. That path is a designed fallback, not a degraded one.

When it does run, the loop pauses whenever the canvas is off-screen or the tab is
backgrounded (`useCanvasActive`).

Two implementation notes worth keeping if you edit `AICore.tsx`:

- The glass is a low-opacity `meshPhysicalMaterial` plus an additive Fresnel rim,
  **not** `MeshTransmissionMaterial`. Transmission samples the scene behind the
  mesh; this canvas is transparent so the page shows through, which means there
  is nothing to sample and the result is a black halo around a solid ball.
- Reflections come from four `<Lightformer>` planes rather than
  `<Environment preset="…">`, which fetches an HDRI from a public CDN at runtime.

---

## Performance

Measured against the production build with Chrome, at 1440×900 and at 390×844
with 4× CPU throttling and a ~1.6 Mbps connection:

| | Desktop | Mobile (throttled) |
| --- | --- | --- |
| FCP | 172 ms | 1.68 s |
| LCP | 792 ms | 2.31 s |
| CLS | 0 | 0 |
| Total blocking | 0 ms | 0 ms |
| Script transferred | 434 kB | 169 kB |

Three constraints that are easy to undo by accident:

- **Do not add `manualChunks` to `vite.config.ts`.** Naming a chunk makes it part
  of the entry's static graph, so Vite emits a `modulepreload` for it and the
  browser fetches it on first paint — which silently defeats every lazy boundary
  in the app, including the WebGL runtime.
- **The hero paragraph is the LCP element**, and the loader overlay sits on top of
  it. The loader clips away from the top so the hero is uncovered first, and both
  the loader's floor and the paragraph's entrance are kept short. Lengthening
  either adds directly to LCP.
- **Below-the-fold weight is deferred.** React Hook Form and Zod (~29 kB gzipped)
  load only when the contact form approaches the viewport (`DeferUntilNear`), and
  the detail pages are a separate route chunk.

---

## Accessibility

Zero axe-core violations (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`,
`best-practice`) across the home page in both themes, a detail page, and 404.

- Semantic landmarks, skip link, visible focus rings, 44px minimum touch targets.
- Animated headlines expose the real string once and mark the per-word copy
  `aria-hidden`, so nothing is read out letter by letter.
- The SVG architecture diagram is `aria-hidden` with a text equivalent
  (`ArchitectureList`). The capability list on project cards is *not* hidden — it
  is the only place the card states what the system does.
- `prefers-reduced-motion` collapses animation in CSS *and* is read in JS, so
  reduced-motion visitors skip the intro, Lenis, and the 3D scene entirely.
- `prefers-reduced-transparency` swaps the navbar's frosted background for an
  opaque one.

---

## Structure

```
src/
  components/
    layout/    Navbar, Footer, Loader, ScrollRestoration
    three/     HeroCanvas, AICore, ParticleField
    ui/        Button, Section, Reveal, TextReveal, toggles, diagrams, form
  context/     Theme, Sound, Scroll (Lenis), Device (capability tier)
  data/        All content
  hooks/       Media queries, magnetic pointer, active section, canvas gating, meta
  lib/         cn, motion tokens, AudioManager, device detection
  pages/       Home, project detail, 404
  sections/    Hero, About, Experience, Projects, Expertise, Skills,
               Certifications, GitHub, Blog*, Testimonials*, Contact
  types/       Content types
scripts/       sitemap + OG card generation (run by `npm run build`)
```

`*` render `null` until their data arrays have content.

### Known trade-offs

- `oxlint` reports four `only-export-components` warnings — each context file
  exports a provider and its consumer hook together. Splitting them would add
  four indirection files to silence a dev-only Fast Refresh notice.
- The OG card is generated as SVG (`public/og.svg`). X/Twitter and some chat
  clients will not render an SVG preview; run it through any SVG-to-PNG converter
  and save as `public/og.png` if those previews matter.
- The site is client-rendered. Content is in the DOM and crawlable, but adding
  prerendering would be the single biggest remaining LCP win on slow mobile.
