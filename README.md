# Atharv Shinde — Portfolio (React + Vite)

React + Vite version of Atharv Shinde's portfolio website: curtain loader
(the little scarlet-red race car pushes the black curtain — red edge
stripe — to reveal ATHARV / SHINDE),
home index with four chamfered bands (Work / Experience / About / Contact),
animated project cards (Botman RAG flow, orchestration orbit, OCR scan
beam, surveillance viewfinder) with matching detail pages, and the
POST /hire-me contact card.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build
```

The production output lands in `dist/` — deploy that folder to any static
host (Vercel, Netlify, GitHub Pages, …).

## Where to edit content

Almost everything editable lives in **`src/data/content.js`**:

- `PORTRAIT_URL`, `LINKS` — photo, GitHub / LinkedIn / resume / email
- `STATS`, `EXPERIENCE` — stat cards and roles on the Experience page
- `CAPS` — capabilities grid on the Work page
- `TOOLKIT`, `FOCUS_AREAS`, `CERTIFICATIONS` — About page lists
- `PROJECTS` — project detail pages (title, overview, sections, stack,
  next-project order, and the designed art panel as an HTML string)

Page copy that is part of the layout (headings, intro paragraphs, bio,
contact statement) lives in the matching component in `src/components/`
(`Home.jsx`, `Work.jsx`, `Experience.jsx`, `About.jsx`, `Contact.jsx`).

## Project structure

```
index.html                  entry page (fonts + title)
src/
  main.jsx                  React entry
  App.jsx                   navigation, loader sequence, scroll reveals
  styles.css                the site's full stylesheet
  data/content.js           editable content (see above)
  components/
    Loader.jsx              curtain loader (car pushes the black curtain)
    Home.jsx                home index: header, hero note, four bands
    TabBar.jsx              folder-tab navigation on inner pages
    Work.jsx                project cards + capabilities
    ProjectDetail.jsx       single project page + next-project card
    Experience.jsx          stats, roles, recognition
    About.jsx               bio, education, toolkit, certifications
    Contact.jsx             contact statement + POST /hire-me card
    Footer.jsx              inner-page footer
    RaceCar.jsx             the little scarlet-red animated race car (SVG)
```

Notes:

- The portrait photo and resume PDF are loaded from
  `https://atharvshinde.vercel.app/` (see `src/data/content.js`) — swap in
  local files there if you move them.
- The loader runs ~4.1s and is skippable with a click/tap/keypress; it is
  instant for visitors with `prefers-reduced-motion`.
