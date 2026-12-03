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
- When content changes, update `UPDATED` in `build/build.mjs`.
