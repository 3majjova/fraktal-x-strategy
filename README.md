# Fraktal on X

Fraktal's evidence-based strategy for growing on X, December 2026 to January 2027: how X's ranking works now, what the research says, the plan, the tests, and what each founder does every day.

## Content

- `content/report.md`: the research report (51 graded claims, 10 hypotheses tested, tools library, 16 open questions, all sources).
- `content/operating-plan.md`: the operating plan and action checklists.

The site is built from these two files. Every number on the site must trace to one of them.

## Site

- Live: https://3majjova.github.io/fraktal-x-strategy/
- Build: `node build/build.mjs` (Node 18+, no dependencies). It renders `content/*.md` through `build/` into `docs/`, which GitHub Pages serves from `main`.
- `src/` holds the stylesheet, the small client script (hypothesis cards, checklists) and self-hosted fonts (Geist, IBM Plex Mono). The logo is `favicon.svg` from Bojan's Fraktal glass mark site (fraktal-logo.pages.dev).
- When content changes, update `UPDATED` in `build/build.mjs`, or add the page to `UPDATED_4DEC` (pages changed on 4 Dec 2026). In the content files, `{Updated 4 Dec 2026}` renders as an update label.

## Deck

- Live: https://3majjova.github.io/fraktal-x-strategy/deck/
- Hand-written in `src/deck/` (`index.html`, `deck.css`, `deck.js`); the build copies it to `docs/deck/`. Keys: ←/→, Space, PageUp/PageDown, Home/End, `N` notes, `O` overview, `F` fullscreen; `#3` opens slide 3.
- PDF backup: `src/deck/fraktal-x-strategy-deck.pdf`, printed from the deck's print stylesheet with headless Chrome (one 1600×900 page per slide). Re-print it whenever slides change.
