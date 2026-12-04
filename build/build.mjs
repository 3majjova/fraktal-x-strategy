// Builds the Fraktal on X site from content/report.md and content/operating-plan.md into docs/.
// Run: node build/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  esc, inline, section, intro, paragraphs, tables, para, table, blocks,
  certBadge, verdictBadge, ourRead, capFirst, dedupeHeadings,
} from './lib.mjs';
import { weightsChart, bufferChart, bergerChart, pewChart, casesChart, reachDiagram, resultsChart } from './charts.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'docs');
const UPDATED = '3 Dec 2026'; // pages not touched on 4 Dec
// Pages changed in the 4 Dec 2026 pass show that date instead.
const UPDATED_4DEC = new Set(['index.html', 'how-x-works.html', 'x-rules.html', 'research.html', 'hypotheses.html', 'plan.html', 'lukas-plan.html', 'tools.html', 'checklists.html', 'claims.html', 'sources.html']);
const updatedFor = (slug) => (UPDATED_4DEC.has(slug) ? '4 Dec 2026' : UPDATED);
const REPO = 'https://github.com/3majjova/fraktal-x-strategy';
const report = fs.readFileSync(path.join(ROOT, 'content/report.md'), 'utf8');
const plan = fs.readFileSync(path.join(ROOT, 'content/operating-plan.md'), 'utf8');

// ---------- Pages ----------
const PAGES = [
  { slug: 'index.html', nav: 'Overview', title: 'Fraktal on X', card: 'The core idea, the eight decisions for this week, the 60 days and who owns what.' },
  { slug: 'how-x-works.html', nav: 'How X works in 2026', title: 'How X works in 2026', card: 'What X\'s published 2026 ranking code does to a post: who sees it, for how long, and what counts against it.' },
  { slug: 'x-rules.html', nav: 'X\'s rules and product facts', title: 'X\'s rules and product facts', card: 'Premium, reply ranking, limits, automation rules, links, the Following feed, Spaces, Communities, analytics.' },
  { slug: 'research.html', nav: 'What the research says', title: 'What the research says', card: 'Studies, vendor data and AI-tool launch cases, with charts and where the sources disagree.' },
  { slug: 'hypotheses.html', nav: 'Our hypotheses, tested', title: 'Our hypotheses, tested', card: 'Ten working hypotheses checked against the evidence. Five hold, four need rewriting, one is settled.' },
  { slug: 'plan.html', nav: 'The operating plan', title: 'The operating plan', card: 'Who sees what you post, where each founder starts, the daily routine, the reply list, mistakes to avoid, Premium, the company account and Spaces.' },
  { slug: 'lukas-plan.html', nav: 'Luka\'s plan, reviewed', title: 'Luka\'s plan, reviewed', card: 'What to keep, change and add in Luka\'s 60-day launch plan.' },
  { slug: 'measurement.html', nav: 'Measurement and tests', title: 'Measurement and tests', card: 'The metrics, the three main tests and sixteen open questions with their decision rules.' },
  { slug: 'tools.html', nav: 'Tools', title: 'Tools', card: 'Evidence sources, X data, research sources and vendors, marked Use, Maybe or Avoid.' },
  { slug: 'checklists.html', nav: 'Action checklists', title: 'Action checklists', card: 'What each founder and the company account do this week, every day and every week.' },
  { slug: 'claims.html', nav: 'All 51 claims', title: 'All 51 claims', card: 'Every graded claim with its source, type, strength and certainty.' },
  { slug: 'sources.html', nav: 'Sources and method', title: 'Sources and method', card: 'How the evidence is graded, the conclusion, and every source.' },
];

const LOGO = 'assets/favicon.svg';

function navList(current) {
  return '<ul class="navlist">' + PAGES.map((p, i) =>
    `<li><a href="${p.slug}"${p.slug === current ? ' aria-current="page"' : ''}><span class="n">${String(i + 1).padStart(2, '0')}</span><span>${esc(p.nav)}</span></a></li>`).join('') + '</ul>';
}

function shell(slug, body, { lede, description } = {}) {
  const idx = PAGES.findIndex((p) => p.slug === slug);
  const page = PAGES[idx];
  const prev = PAGES[idx - 1];
  const next = PAGES[idx + 1];
  const title = slug === 'index.html' ? 'Fraktal on X: the strategy' : `${page.title} · Fraktal on X`;
  const UPD = updatedFor(slug);
  const pager = `<nav class="pager" aria-label="Previous and next page">${prev ? `<a class="prev" href="${prev.slug}"><small>Previous</small>${esc(prev.nav)}</a>` : ''}${next ? `<a class="next" href="${next.slug}"><small>Next</small>${esc(next.nav)}</a>` : ''}</nav>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description || page.card)}">
<meta name="theme-color" content="#070819">
<link rel="icon" href="${LOGO}" type="image/svg+xml">
<link rel="preload" href="assets/fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="brand" href="index.html"><img src="${LOGO}" alt="" width="26" height="26"><span>Fraktal on X</span></a>
  <a class="decklink" href="deck/">Deck</a>
  <span class="stamp">Last updated ${UPD}</span>
  <details class="menu"><summary>Menu</summary><div class="drop"><nav aria-label="Site">${navList(slug)}</nav></div></details>
</header>
<div class="layout">
  <aside class="side"><nav aria-label="Site">${navList(slug)}<a class="deck-side" href="deck/"><span class="n dot" aria-hidden="true"></span><span>Deck</span></a></nav>
    <div class="side-note">Every claim links to <a href="claims.html">its graded entry</a> and its source. Labels marked <span class="lbl">Our read</span> are our inference.</div>
  </aside>
  <main id="main">
    <header class="hero">
      <div class="eyebrow">${String(idx + 1).padStart(2, '0')} / ${PAGES.length}</div>
      <h1>${esc(slug === 'index.html' ? 'Fraktal on X' : page.title)}</h1>
      ${lede ? `<p class="lede">${lede}</p>` : ''}
      <div class="meta">Last updated ${UPD}</div>
    </header>
    ${dedupeHeadings(body)}
    ${pager}
    <footer class="foot"><span>Last updated ${UPD}. Built from the research report and the operating plan in <a href="${REPO}">the repository</a>.</span><span><a href="claims.html">All 51 claims</a> · <a href="sources.html">Sources</a></span></footer>
  </main>
</div>
<script src="assets/site.js" defer></script>
</body>
</html>
`;
}

const doBox = (items, sub) => `<section class="dobox" aria-labelledby="do-h"><h2 id="do-h">What we do</h2>${sub ? `<div class="sub">${sub}</div>` : ''}<ul>${items.map((i) => `<li>${inline(i)}</li>`).join('')}</ul></section>`;

// ---------- Claims ----------
const CLAIMS_SEC = section(report, 'Fifty-one claims graded: strong on mechanics, thin on outcomes');
const CLAIM_GROUPS = [
  { key: 'Ranking mechanics in X\'s 2026 code', title: 'Ranking mechanics in X\'s 2026 code' },
  { key: 'X\'s official rules and product facts', title: 'X\'s official rules and product facts' },
  { key: 'Outside data and research', title: 'Outside data and research' },
  { key: 'Case studies and thin-evidence claims', title: 'Case studies and thin-evidence claims' },
].map((g) => ({ ...g, rows: tables(section(CLAIMS_SEC, g.key))[0].rows }));
const CLAIMS = Object.fromEntries(CLAIM_GROUPS.flatMap((g) => g.rows).map((r) => [r[0], r]));
if (Object.keys(CLAIMS).length !== 51) throw new Error('Expected 51 claims, got ' + Object.keys(CLAIMS).length);

// Coarse source-type tags. The report's full "type · strength" text is always shown beside them.
const TYPE_TAGS = {
  C1: ['Code'], C2: ['Code'], C3: ['Code'], C4: ['Code', 'Official'], C5: ['Code'], C6: ['Code'], C7: ['Code', 'Official'],
  C8: ['Code'], C9: ['Code'], C10: ['Code'], C11: ['Code'], C12: ['Code'], C13: ['Code'], C14: ['Code'], C15: ['Official'],
  C16: ['Code'], C17: ['Code'], C18: ['Official'], C19: ['Official'], C20: ['Official'], C21: ['Official'], C22: ['Official'],
  C23: ['Press', 'Code'], C24: ['Press', 'Official'], C25: ['Official'], C26: ['Press'], C27: ['Press'],
  C28: ['Dataset'], C29: ['Preprint'], C30: ['Dataset'], C31: ['Dataset'], C32: ['Peer-reviewed'], C33: ['Peer-reviewed'],
  C34: ['Peer-reviewed'], C35: ['Peer-reviewed'], C36: ['Peer-reviewed'], C37: ['Dataset'], C38: ['Mixed'], C39: ['Dataset'],
  C40: ['Press'], C41: ['Dataset', 'Anecdote'], C42: ['Dataset'], C43: ['Peer-reviewed', 'Press'], C44: ['Preprint'],
  C45: ['Case study'], C46: ['Case study'], C47: ['Case study', 'Anecdote'], C48: ['Anecdote'], C49: ['Conference paper'],
  C50: ['Dataset', 'Peer-reviewed'], C51: ['Anecdote'],
};
const tag = (t) => `<span class="t">${esc(t)}</span>`;

function claimCard(id, { anchor = false } = {}) {
  const [cid, stmt, src, type, cert, impl] = CLAIMS[id];
  return `<article class="claim"${anchor ? ` id="${cid}"` : ''}>
<div class="head"><a class="id" href="claims.html#${cid}">${cid}</a>${TYPE_TAGS[cid].map(tag).join('')}</div>
<p class="stmt">${inline(stmt)}</p>
<dl>
<dt>Source</dt><dd>${inline(src, { noIds: true })}</dd>
<dt>Type</dt><dd><span class="typefull">${esc(type)}</span></dd>
<dt>Certainty</dt><dd>${inline(cert, { cert: true })}</dd>
<dt>${ourRead}</dt><dd class="inf">${inline(impl)}</dd>
</dl></article>`;
}
const claimRange = (a, b, opts) => {
  const out = [];
  for (let i = a; i <= b; i++) out.push(claimCard('C' + i, opts));
  return `<div class="claims">${out.join('\n')}</div>`;
};

// ---------- Shared report sections ----------
const SEC_RANKER = section(report, 'Only original posts can reach strangers in X\'s 2026 ranker');
const SEC_OUTSIDE = section(report, 'Outside data rewards utility and continuity, not outrage or volume');
const SEC_LAUNCH = section(report, 'AI-tool launches spread through demos, numbers and how-to threads');
const SEC_VIEWS = section(report, 'Views and results in six self-reported cases');
const DISAGREE = tables(section(CLAIMS_SEC, 'Where the sources disagree'))[0];
const THIN = paragraphs(section(CLAIMS_SEC, 'Thin evidence to avoid acting on alone'))[0];
const SEC_HYP = section(report, 'Five hypotheses hold, four need rewriting, one is settled by code');
const SEC_LUKA = section(report, 'Luka\'s plan survives with new metrics, a daily original and guardrails');
const SEC_TOOLS = section(report, 'Use X\'s repository and API; avoid scrapers and stale guides');
const SEC_OPEN = section(report, 'Sixteen open questions, and the tests that settle them by 29 January');
const DECISIONS = tables(section(report, 'Eight decisions the founders can make this week'))[0];

const certCell = (i, c, ci) => (i === ci ? inline(c, { cert: true }) : inline(c));

const disagreeTable = () => table(DISAGREE, {
  label: 'Where the sources disagree', infCols: ['How this report treats it'],
});

// ---------- 1. Overview ----------
function pageOverview() {
  const idea = section(plan, 'The idea in one line');
  const who = tables(section(plan, 'Who posts'))[0];
  const days = tables(section(plan, 'The 60 days'))[0];
  const owners = who.rows.map(([acct, job, note]) => `<div class="owner"><h3>${esc(acct)}</h3><p>${inline(job)}</p><p class="note">${inline(note)}</p></div>`).join('');
  const timeline = '<ol class="timeline">' + days.rows.map(([w, what]) => `<li><span class="when">${esc(w)}</span><span class="what">${inline(what)}</span></li>`).join('') + '</ol>';
  const cards = PAGES.slice(1).map((p, i) => `<a class="card" href="${p.slug}"><span class="n">${String(i + 2).padStart(2, '0')}</span><h3>${esc(p.nav)}</h3><p>${esc(p.card)}</p></a>`).join('');
  const legend = `<div class="legend">
<div class="panel"><h3>Certainty</h3>
<div class="row">${certBadge('High')}<span>Strong sources agree, or X's code says it directly.</span></div>
<div class="row">${certBadge('Medium')}<span>Good sources, with gaps or conflicts.</span></div>
<div class="row">${certBadge('Low')}<span>Thin, old or confounded evidence.</span></div>
<div class="row">${certBadge('Unknown')}<span>No reliable evidence either way.</span></div>
<p class="chart-note">Certainty applies to the claim exactly as worded. A count can be High while its causal reading is Low.</p></div>
<div class="panel"><h3>Source type</h3>
<div class="badges">${['Code', 'Official', 'Peer-reviewed', 'Preprint', 'Dataset', 'Press', 'Case study', 'Anecdote', 'Mixed', 'Conference paper'].map(tag).join(' ')}</div>
<p class="chart-note">Code is X's published ranking code. Official is X's help, policy or developer pages. Dataset covers vendor datasets with a disclosed method and probability surveys. Each claim also shows the report's full wording of its type and strength.</p></div>
<div class="panel"><h3>Verdicts</h3>
<div class="row"><span>Hypotheses</span><span class="badges">${['Holds', 'Partly holds', 'Needs rewriting', 'Settled'].map(verdictBadge).join(' ')}</span></div>
<div class="row"><span>Luka's plan</span><span class="badges">${['Keep', 'Change', 'Add', 'Validate'].map(verdictBadge).join(' ')}</span></div>
<div class="row"><span>Tools</span><span class="badges">${['Use', 'Maybe', 'Avoid'].map(verdictBadge).join(' ')}</span></div></div>
<div class="panel"><h3>Fact or judgment</h3>
<div class="row"><span><a class="cid" href="claims.html#C3">C3</a> <a class="cid" href="hypotheses.html#H7">H7</a></span><span>Claim and hypothesis IDs. Each links to its full entry.</span></div>
<div class="row">${ourRead}<span>Our inference from the evidence, kept apart from what a source states.</span></div>
<div class="row"><span class="lbl">Our call</span><span>A rule in the plan that is our judgment, not a finding.</span></div></div>
</div>`;
  const decisions = table(DECISIONS, { label: 'Eight decisions', cell: (i, c) => certCell(i, c, 2) });
  const body = `
<section class="idea" aria-label="The core idea"><div class="big">Replies build relationships. <em>Original posts and quote posts carry reach.</em></div>
<p>${inline(idea.replace(/^Replies build relationships; original posts and quote posts carry reach\.\s*/, ''))}</p></section>

<h2 id="decisions">Eight decisions the founders can make this week</h2>
<p class="prose">The recommendations are our inference from the evidence on the other pages. The last column says what would change each one.</p>
${decisions}

<h2 id="days">The 60 days</h2>
<p class="prose">${inline('Luka\'s 60 days run from Tue 1 Dec 2026 to Fri 29 Jan 2027.')}</p>
${timeline}

<h2 id="who">Who owns what</h2>
<div class="owners">${owners}</div>
<p class="prose">${inline(paragraphs(section(plan, 'Who posts'))[0])}</p>

<h2 id="legend">How to read the badges</h2>
${legend}

<h2 id="sections">Every section</h2>
<div class="cards">${cards}</div>`;
  return shell('index.html', body, {
    lede: 'How Fraktal\'s four founders grow on X from December 2026 to the end of January 2027. Every claim on this site shows its source type and how sure we are, and links to its source.',
    description: 'Fraktal\'s evidence-based plan for X: what X rewards, how sure we are, what we decided and what each founder does every day.',
  });
}

// ---------- 2. How X works ----------
function pageHowX() {
  const ps = paragraphs(SEC_RANKER);
  const changes = [
    ['20 Jan 2026', '[TechCrunch](https://techcrunch.com/2026/01/20/x-open-sources-its-algorithm-while-facing-a-transparency-fine-and-grok-controversies/) reports that X open-sourced its algorithm. The report lists this article only in its sources.', 'Press headline only'],
    ['6 May 2026', 'X shuts down Communities. X said fewer than 0.4% of users used them, yet they produced 80% of spam reports, scams and malware (C26).'],
    ['10 Jul 2026', 'X starts testing a mutual-follow boost on the reply weight, at values of 5, 10, 15 and 20 (C7).'],
    ['13 Jul 2026', 'A boost of 20 rolls out (C7).'],
    ['24 Jul 2026', 'The boost is set to 15. The reply weight on an author\'s originals becomes 20 for viewers who follow each other with the author (C7).'],
    ['Aug 2026', 'The weights are public by now. The report marks a guide that calls them private as false since August 2026.'],
    ['Aug to 30 Sep 2026', 'The cold-start thresholds change twice (C5).'],
    ['8 Oct 2026', 'Ranking "predicts time spent much better", per X\'s README (C15).'],
    ['13 Oct 2026', 'Retrieval is trained to surface posts "people read all the way through" (C15).'],
    ['1 Dec 2026', 'Last sync of the published defaults from production: `2026-12-01T16:00:28Z`.'],
  ];
  const tl = '<ol class="timeline">' + changes.map(([w, t, label]) => `<li><span class="when">${esc(w)}</span><span class="what">${label ? `<span class="lbl">${esc(label)}</span> ` : ''}${inline(t)}</span></li>`).join('') + '</ol>';
  const absent = `<aside class="callout warn" aria-labelledby="absent-h"><h3 id="absent-h">Not in the code</h3>
<p>Things X advice often assumes, which the researchers did not find in the 2026 code.</p>
<ul class="absent">
<li><span>${inline('No explicit Premium weight or verification term in the ranking files read. One search output was truncated, so a targeted re-check is pending (C10).')}</span></li>
<li><span>${inline('No Spaces term.')}</span></li>
<li><span>${inline('No link-penalty parameter. Opening a link carries a small positive weight of 0.2 (C23).')}</span></li>
<li><span>${inline('No video bonus. Every video-specific head is weighted zero (C1).')}</span></li>
<li><span>${inline('No explicit account-age rule. The only age rule hides accounts younger than 72 hours from non-followers\' notifications, and only for people who switched that filter on (C14).')}</span></li>
<li><span>${inline('{Updated 4 Dec 2026} But the model does see the author. X\'s post-embedding renderer for recommendation ([grox/flows/mm_emb/renderer_v82.py](https://github.com/xai-org/x-algorithm/blob/main/grox/flows/mm_emb/renderer_v82.py)) writes the author\'s verification and subscription tier, bio, follower and following counts and join date into what the model reads. There is no explicit weight or rule, but a learned effect can\'t be ruled out (C10, C14).')}</span></li>
</ul></aside>`;
  const body = `
<div class="prose">
<h2>Only original posts can reach strangers in X's 2026 ranker</h2>
${para(ps[0])}
${para(ps[1])}
</div>
${reachDiagram()}
<div class="prose">
<h2>The weights say what kind of original to write</h2>
${para(ps[2])}
</div>
${weightsChart()}
<div class="prose">
<h2>Replies under large accounts are policed by a model</h2>
${para(ps[3])}
<h2>What the code leaves out</h2>
${para(ps[4])}
</div>
${absent}
<h2>What changed in 2026</h2>
<p class="prose">Dated changes only, as recorded in the report.</p>
${tl}
<h2 id="claims">Claims C1 to C17</h2>
<p class="prose">All from X's published code and its README, read at commit <code>134239e</code> on 2 December 2026.</p>
${claimRange(1, 17)}
${doBox([
    'Reply every day to meet people in conversations. Replies reach strangers only under the post they answer (C3).',
    'Post 1 to 3 originals or quote posts a day, at least 1, spaced hours apart. Only these reach strangers (C3, C4, C9).',
    'Publish important posts when you can stay online for the next 2 hours, and answer comments inside that window (C5, C8).',
    'Write what an operator would forward, quote or answer: workflows, templates, demos. Never promote off-topic to strangers (C1, C2).',
    'Follow ICP people on purpose. Genuine mutual follows raise the reply weight on your originals in their feed (C7, H2).',
    'Type replies by hand in the official app. Never put two founders in one sub-thread under an account above 180,000 followers (C12, C13).',
    'Every week, diff param.rs and re-plan if the push window, the mutual-follow boost or reply settings change.',
  ])}`;
  return shell('how-x-works.html', body, {
    lede: 'X publishes its ranking code, and the defaults were mirrored from production on 1 December 2026. This page shows what the code does to a post: who can see it, for how long, and what counts for and against it.',
  });
}

// ---------- 3. X's rules ----------
function pageRules() {
  const groups = [
    ['Premium', [18, 19]], ['Reply ranking', [20]], ['Daily limits', [21]], ['Automation and authenticity', [22]],
    ['Links', [23]], ['The Following feed', [24]], ['Spaces', [25]], ['Communities', [26]], ['Analytics', [27]],
  ];
  const rel = ['Link penalty', 'Following feed', 'Spaces captions and scheduling', 'Account analytics tier', 'Reply-ranking wording', 'Communities'];
  const sub = { head: DISAGREE.head, rows: DISAGREE.rows.filter((r) => rel.includes(r[0])) };
  const body = `
<p class="prose">${inline('help.x.com blocks automated reading, so these pages were read from dated Wayback Machine snapshots or, where marked, from search summaries of the live page. Pages lag the product, so re-check the wording before relying on it.')}</p>
${groups.map(([t, ids]) => `<h2>${esc(t)}</h2>${ids.map((n) => `<div class="claims">${claimCard('C' + n)}</div>`).join('')}`).join('\n')}
<h2>Where official pages and other sources disagree</h2>
${table(sub, { label: 'Disagreements on rules and product facts', infCols: ['How this report treats it'] })}
${doBox([
    'Nick, Luka and Bojan already have Premium. A new account follows X\'s order: finish the profile, leave photo, name and handle alone for more than 3 days, verify a phone number, then subscribe at $8 a month on web (C18, C19). {Updated 4 Dec 2026}',
    'We use Premium for reply placement, longer posts, editing and analytics. X promises no feed reach for it, and the code has no explicit Premium weight (C10, C18, H1).',
    'Put the download link in the first reply or the profile, not the main post, until our test says otherwise (C23).',
    'Each founder writes in their own words. No pods, no shared copy, no automated likes, replies or follows (C22).',
    'Keep a private X List of reply targets. Communities are gone (C26).',
    'Put "Claude", "ChatGPT", "Codex" or "agents" in Space titles. The API finds Spaces only by title (C25).',
    'Don\'t assume followers see every post (C24).',
  ])}`;
  return shell('x-rules.html', body, {
    lede: 'What X\'s own pages say about Premium, reply ranking, daily limits, automation and authenticity, links, the Following feed, Spaces, Communities and analytics. Claims C18 to C27.',
  });
}

// ---------- 4. Research ----------
function pageResearch() {
  const o = paragraphs(SEC_OUTSIDE);
  const l = paragraphs(SEC_LAUNCH);
  const body = `
<div class="prose">
<h2>Outside data favours useful posts and steady posting over outrage and volume</h2>
<h3>Premium</h3>
${para(o[0])}
</div>
${bufferChart()}
<div class="prose">
<h3>What spreads</h3>
${para(o[1])}
</div>
${bergerChart()}
<div class="prose">
<h3>Formats and links</h3>
${para(o[2])}
<h3>Volume and answering comments</h3>
${para(o[3])}
<h3>Who reads, and where</h3>
${para(o[4])}
</div>
${pewChart()}
<div class="prose">
<h2>AI-tool launches spread through demos, numbers and how-to threads</h2>
${para(l[0])}
</div>
${casesChart()}
<div class="prose">
<h3>The counter-evidence</h3>
${para(l[1])}
</div>
<h2 id="views-vs-results">Views and results in six self-reported cases</h2>
<div class="prose"><p>${inline(paragraphs(SEC_VIEWS)[0])}</p></div>
${resultsChart()}
${table(tables(SEC_VIEWS)[0], { label: 'Views and results, self-reported' })}
<h2 id="claims">Claims C28 to C44: outside data and research</h2>
${claimRange(28, 44)}
<h2>Claims C45 to C51: case studies and thin evidence</h2>
${claimRange(45, 51)}
<h2 id="disagree">Where the sources disagree</h2>
${disagreeTable()}
<aside class="callout warn" id="thin"><h3>Thin evidence to avoid acting on alone</h3><p>${inline(THIN)}</p></aside>
${doBox([
    'Post things that are useful, surprising or both, and never hostile (C35, C36).',
    'Never go a week dark. Weeks without posts did worse, and per-post engagement did not rise with volume (C30).',
    'Answer people who comment, stay on one topic, and follow selectively (C32).',
    'Lead with a short demo clip, then usage numbers and how-I-use-it walk-throughs (C45, C46).',
    'Judge posts by ICP-fit follows, profile visits, bookmarks and downloads. Treat views, likes and follower counts as noisy (C38, H6).',
    'Track downloads by channel from download day. X is weak for chat-app users (C39, C47).',
  ])}`;
  return shell('research.html', body, {
    lede: 'Outside studies, vendor datasets and AI-tool launch cases. Most of this evidence is older or observational, so check the certainty on each claim before acting on it.',
  });
}

// ---------- 5. Hypotheses ----------
function pageHypotheses() {
  const t = tables(SEC_HYP)[0];
  const rows = Object.fromEntries(t.rows.map((r) => [r[0], r]));
  const ps = paragraphs(SEC_HYP);
  const verdictShort = (v) => {
    if (/^Needs rewriting/.test(v)) return 'Needs rewriting';
    if (/^Partly holds/.test(v)) return 'Partly holds';
    if (/settled/i.test(v)) return 'Settled';
    return 'Holds';
  };
  const summaryTable = table(t, {
    label: 'Hypotheses H1 to H10',
    cell: (i, c, r) => {
      if (i === 0) return `<a class="cid" href="#${c}">${c}</a>`;
      if (i === 2) return `${verdictBadge(verdictShort(c))}<br><span class="typefull">${esc(c)}</span>`;
      if (i === 3) return inline(c, { cert: true });
      return inline(c);
    },
  });
  const cards = ps.filter((p) => /^\*\*H\d+\./.test(p)).map((p) => {
    const m = p.match(/^\*\*(H\d+)\. (.+?)\*\*\s*([\s\S]*)$/);
    const [, id, , rest] = m;
    const r = rows[id];
    const [evid, after = ''] = rest.split('*Inference:*');
    const [inf, change = ''] = after.split('*Would change if:*');
    return `<details class="hcard" id="${id}">
<summary><span class="hid">${id}</span><span class="htitle">${inline(r[1])}</span><span class="chev" aria-hidden="true">›</span>
<span class="badges">${verdictBadge(verdictShort(r[2]))}<span class="typefull">${esc(r[2])}</span> ${inline(r[3], { cert: true })}</span></summary>
<div class="body">
<h4>The evidence</h4><p>${inline(evid.trim())}</p>
<div class="ourread">${ourRead}<p>${inline(capFirst(inf.trim()))}</p></div>
<h4>Evidence-backed version ${ourRead}</h4><p>${inline(r[4])}</p>
<h4>Would change if</h4><p>${inline(change.trim())}</p>
</div></details>`;
  }).join('\n');
  const internal = ps.find((p) => p.startsWith('**Internal example, not evidence.**'));
  const body = `
<h2>Five hypotheses hold, four need rewriting, one is settled by code</h2>
${summaryTable}
<h2>Each hypothesis in detail</h2>
<p class="prose">Open a card for the evidence, our reading of it, the version the evidence supports, and what would change the verdict.</p>
${cards}
<aside class="callout side" aria-labelledby="internal-h"><h3 id="internal-h"><span class="lbl">Internal example</span> Not evidence</h3>
<p>${inline(internal.replace('**Internal example, not evidence.**', '').trim())}</p></aside>
${doBox([
    'Keep Premium on every account that replies daily, for reply placement, limits and analytics (H1).',
    'Follow a small, validated, ICP-dense set; follow back followers who fit; never mass-follow (H2).',
    'Post every day and never have a dark week. Most daily actions are substantive replies, plus a few spaced originals (H3).',
    'Answer every substantive comment, ideally inside the post\'s first two hours (H4).',
    'Write long posts and threads about what readers are living through right now: timely, specific and useful (H5).',
    'Speak in other people\'s Spaces now. Host once an ICP guest with an audience is booked (H8).',
    'Plan the backbone weeks ahead and keep a same-day lane for Claude, ChatGPT and Codex news (H9).',
    'Start a new English account unless the dormant one already has an English, AI- or tech-adjacent following (H10).',
  ])}`;
  return shell('hypotheses.html', body, {
    lede: 'The X lead started with ten working hypotheses. Five hold, four need rewriting, and X\'s code settles the tenth: there is no explicit account-age rule.',
  });
}

// ---------- 6. Operating plan ----------
function pagePlan() {
  const names = ['The idea in one line', 'Who sees what you post', 'Who posts', 'Where each founder starts', 'Week 1 set-up (3 to 9 December)', 'The next 7 days', 'The daily routine: 15 focused minutes', 'The reply list', 'What we post', 'Practitioner tactics (anecdotal)', 'Seven mistakes that hurt our reach', 'What Premium gives and how we use it', 'The company account (our proposal)', 'Same-day news lane', 'Spaces playbook', 'How we find Spaces, and who does it', 'Guardrails', 'Measurement', 'The 60 days'];
  const ids = {
    'The idea in one line': 'idea', 'Who sees what you post': 'who-sees-what-you-post', 'Who posts': 'who-posts', 'Where each founder starts': 'where-each-founder-starts',
    'Week 1 set-up (3 to 9 December)': 'week-1', 'The next 7 days': 'next-7-days', 'The daily routine: 15 focused minutes': 'daily-routine', 'The reply list': 'reply-list',
    'What we post': 'what-we-post', 'Practitioner tactics (anecdotal)': 'practitioner-tactics', 'Seven mistakes that hurt our reach': 'mistakes',
    'What Premium gives and how we use it': 'premium', 'The company account (our proposal)': 'company-account', 'Same-day news lane': 'news-lane',
    'Spaces playbook': 'spaces-playbook', 'How we find Spaces, and who does it': 'finding-spaces', 'Guardrails': 'guardrails', 'Measurement': 'measurement', 'The 60 days': 'the-60-days',
  };
  const titles = {
    'Week 1 set-up (3 to 9 December)': 'Week 1 set-up, 3 to 9 December',
  };
  const body = names.map((n) => `<h2 id="${ids[n]}">${esc(titles[n] || n)}</h2><div class="prose">${blocks(section(plan, n), { tableLabel: n })}</div>`).join('\n')
    .replace(/<div class="prose">(<div class="table-wrap)/g, '<div>$1');
  const out = `
<p class="prose">${inline('Window: Luka\'s 60 days, Tue 1 Dec 2026 to Fri 29 Jan 2027. Every rule points to a claim (C1 to C51) or a hypothesis (H1 to H10). Where a rule is our judgment rather than a finding, it says Our call.')}</p>
${body}
${doBox([
    'Nick, Luka and Bojan: 15 focused minutes a day. 1 original or quote in your own words, 3 to 5 thoughtful replies from the reply list, answer the comments on your posts (C3, C11, C30).',
    'Jovan: 8 to 12 substantive replies and 1 to 3 originals or quotes a day, spaced hours apart. Jovan and the company account carry the volume (C3, C9, C20).',
    'Post originals 15:00 to 17:00 Belgrade (9 to 11 a.m. US Eastern) and stay around for the next 2 hours when you can (C5, C8, C32).',
    'Keep the guardrails: own words, typed replies, no pods, no automation (C12, C13, C22).',
  ], 'Your own list, with ticks, is on <a href="checklists.html">Action checklists</a>.')}`;
  return shell('plan.html', out, {
    lede: 'How X shows our posts, where each founder starts, and what we do every day and every week during Luka\'s 60 days. Each rule points to the claim behind it.',
  });
}

// ---------- 7. Luka's plan ----------
function pageLuka() {
  const ps = paragraphs(SEC_LUKA);
  const t = tables(SEC_LUKA)[0];
  const vShort = (v) => (/^Keep/.test(v) ? 'Keep' : /^Change/.test(v) ? 'Change' : /^Add/.test(v) ? 'Add' : /^Validate/.test(v) ? 'Validate' : v);
  const tbl = table(t, {
    label: 'Luka\'s plan: keep, change, add',
    cell: (i, c) => (i === 2 ? `${verdictBadge(vShort(c))}${vShort(c) !== c ? `<br><span class="typefull">${esc(c)}</span>` : ''}` : inline(c)),
  });
  const body = `
<p class="prose">Luka's plan is published at <a class="ext" href="https://fraktal-launch.pages.dev/">fraktal-launch.pages.dev</a>.</p>
<div class="prose"><h2>Luka's plan holds up, with new metrics, a daily original and guardrails</h2>${para(ps[0])}</div>
<h2>Keep, change, add</h2>
${tbl}
${doBox([
    'Make a daily original or quote post per founder explicit. Only originals reach strangers (C3 to C6).',
    'Measure profile visits per 1,000 impressions, bookmarks and ICP-fit follows per post, as weekly medians.',
    'Put the download link in the first reply or profile by default, and run link-in-post as a test (C23).',
    'Validate the 42 seed accounts with a bio sample of about 200 followers each, about $84 through the X API.',
    'Host a Space once an ICP guest with an audience is booked, with a stop rule set in advance (C25, C49).',
    'Decide on pre-registered 2-day block medians. Never drop a format on one week\'s data (C44).',
    'Don\'t ask friends to like or repost. Track downloads by channel from download day (C16, C22, C39).',
  ])}`;
  return shell('lukas-plan.html', body, {
    lede: 'Luka\'s 60-day launch plan, checked against the evidence. Its numbers match the live counters. The structure holds; the metrics, the daily mix and the guardrails change.',
  });
}

// ---------- 8. Measurement ----------
function pageMeasurement() {
  const ps = paragraphs(SEC_OPEN);
  const t = tables(SEC_OPEN)[0];
  const body = `
<h2>How we measure</h2>
<div class="prose">${blocks(section(plan, 'Measurement'))}</div>
<h2>How small an effect we can detect</h2>
<div class="stats">
<div class="stat"><div class="num">about 1.34×</div><div class="cap">Smallest detectable effect if block-to-block variation is modest (σ = 0.5 on a log scale).</div></div>
<div class="stat"><div class="num">about 1.8×</div><div class="cap">Smallest detectable effect if variation is large (σ = 1.0).</div></div>
</div>
<p class="prose">${inline('Both assume four founder accounts and about 23 two-day blocks each after the baseline. Smaller differences will not show, which is why we run at most three main tests at once (C44).')}</p>
<div class="claims">${claimCard('C44')}</div>
<div class="prose"><h2>Sixteen open questions, and the tests that settle them by 29 January</h2>${para(ps[0])}</div>
${table(t, { label: 'Sixteen open questions' })}
${doBox([
    'Pre-register the baseline and the three main tests in a dated document before the data comes in (C44).',
    'Use the first 14 days as a baseline, then 2-day blocks randomized per founder on a schedule made in advance.',
    'Classify new followers by bio against written rules. Two founders classify independently and log disagreements.',
    'Give every format and channel its own download link from download day.',
    'Decide on Fridays from block medians. Never drop a format on one week\'s data.',
  ])}`;
  return shell('measurement.html', body, {
    lede: 'No outside source measures whether X attention turns into Mac downloads from people already paying for Claude or ChatGPT. Our own 60 days can, if we run them as an experiment.',
  });
}

// ---------- 9. Tools ----------
function pageTools() {
  const subs = ['Evidence sources', 'X data and monitoring', 'Audience research and trend sources', 'Scheduling and analytics vendors', 'Scrapers and unofficial data'];
  const body = `
<div class="prose">${para(intro(SEC_TOOLS))}</div>
${subs.map((s) => {
    const txt = section(SEC_TOOLS, s);
    const t = tables(txt)[0];
    const after = paragraphs(txt);
    return `<h2>${esc(s)}</h2>${table(t, { label: s, cell: (i, c) => (i === t.head.length - 1 ? inline(c, { verdicts: true }) : inline(c)) })}${after.map((p) => `<p class="prose">${inline(p)}</p>`).join('')}`;
  }).join('\n')}
${doBox([
    'Pull X data through the pay-per-use X API from a company developer account.',
    'Diff param.rs weekly and run the Under the Hood check per account every week.',
    'Use a private X List for reply targets and the X API Spaces search for "Claude", "Codex" and "agents".',
    'Pick one scheduler at most. Every scheduler gets OAuth access to the founders\' accounts.',
    'Use no scrapers. They run on session cookies that X\'s Terms forbid.',
  ])}`;
  return shell('tools.html', body, {
    lede: 'What to use, what to try and what to avoid for evidence, X data, audience research and scheduling.',
  });
}

// ---------- 10. Checklists ----------
function pageChecklists() {
  const txt = section(plan, 'Action checklists');
  const lists = [];
  let cur = null;
  for (const line of txt.split('\n')) {
    const h = line.match(/^\*\*(.+)\*\*$/);
    if (h) { cur = { name: h[1], items: [] }; lists.push(cur); continue; }
    const li = line.match(/^- (.*)$/);
    if (li && cur) cur.items.push(li[1]);
  }
  const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  const cap = (s) => (/^\S+\.\S/.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1));
  const body = lists.map((l) => {
    const key = slug(l.name.split(' (')[0]);
    let html = '';
    let n = 0;
    for (const item of l.items) {
      const m = item.match(/^(This week|Every day|Every week): (.*)$/);
      const period = m ? m[1] : null;
      const rest = (m ? m[2] : item).replace(/\.$/, '');
      const parts = period ? rest.split(rest.includes('; ') ? '; ' : ', ') : [rest];
      html += (period ? `<p class="period">${esc(period)}</p>` : '') + '<ul class="checklist">' + parts.map((p) => {
        const id = `${key}-${(period || 'all').toLowerCase().replace(/ /g, '-')}-${n++}`;
        return `<li><label><input type="checkbox" id="${id}"><span>${inline(cap(p.trim()))}</span></label></li>`;
      }).join('') + '</ul>';
    }
    return `<section class="who panel" data-checklist aria-labelledby="h-${key}"><div class="who-head"><h2 id="h-${key}">${esc(l.name)}</h2><span class="progress" aria-live="polite"></span></div>${html}<button type="button" class="btn btn--ember-outline" data-reset hidden>Clear ticks</button></section>`;
  }).join('\n');
  const note = `<p class="prose"><span class="lbl upd">Updated 4 Dec 2026</span> The daily lists for Nick, Luka and Bojan now follow the 15-focused-minutes routine; Jovan carries the reply volume. The reasons are on <a href="plan.html#daily-routine">The operating plan</a>.</p>`;
  return shell('checklists.html', note + body + `<p class="prose chart-note" style="margin-top:18px">Ticks are saved in this browser only. Nobody else sees them, and they stay empty in a private window. The full routine and its reasons are on <a href="plan.html">The operating plan</a>.</p>`, {
    lede: 'What each founder and the company account do this week, every day and every week. Tick items off as you go.',
  });
}

// ---------- 11. Claims ----------
function pageClaims() {
  const body = `
<p class="prose">${inline('Each claim carries a source type, a strength (Strong, Moderate or Weak) and a certainty for the claim exactly as worded. The last line of each card is our reading of what the claim means for Fraktal; the report marks that column as inference throughout.')}</p>
<nav class="badges" aria-label="Claim groups" style="margin:10px 0 4px">${CLAIM_GROUPS.map((g, i) => `<a class="btn" href="#g${i + 1}">${esc(g.title)}</a>`).join(' ')}</nav>
${CLAIM_GROUPS.map((g, i) => `<h2 id="g${i + 1}">${esc(g.title)}</h2><div class="claims">${g.rows.map((r) => claimCard(r[0], { anchor: true })).join('\n')}</div>`).join('\n')}`;
  return shell('claims.html', body, {
    lede: 'Each of the 51 claims below has a grade. The evidence is strong on how X\'s ranking works and thin on what it does for followers and downloads.',
  });
}

// ---------- 12. Sources ----------
function pageSources() {
  const grading = paragraphs(section(report, 'How this report grades evidence'))[0];
  const concl = paragraphs(section(report, 'Conclusion'));
  const src = section(report, 'Sources');
  const srcIntro = intro(src);
  const groups = src.split(/\n### /).slice(1).map((g) => {
    const [title, ...lines] = g.split('\n');
    const items = lines.filter((l) => l.startsWith('- ')).map((l) => {
      const t = l.slice(2);
      const m = t.match(/^(.*?):\s+(https?:\/\/.*)$/);
      if (!m) return `<li><span class="slabel">${inline(t)}</span></li>`;
      const urls = m[2].split(/\s+;\s+/).map((u) => u.trim()).filter(Boolean);
      return `<li><span class="slabel">${inline(m[1])}</span><span class="urls">${urls.map((u) => `<a href="${esc(u)}" rel="noopener">${esc(u.replace(/^https?:\/\//, ''))}</a>`).join('')}</span></li>`;
    }).join('');
    return `<section class="srcgroup"><h3>${esc(title.trim())}</h3><ul>${items}</ul></section>`;
  }).join('\n');
  const body = `
<div class="prose">
<h2>How the report grades evidence</h2>
<p>${inline(grading)}</p>
<h2>Conclusion</h2>
${concl.map((p) => `<p>${inline(p)}</p>`).join('')}
<h2 id="updates">Updates</h2>
<ul class="updates">
<li><strong>4 Dec 2026.</strong> ${inline('H5 now holds (Medium): Jovan clarified that "emotional" meant why people read, what they are living through now, not emotional tone (H5).')}</li>
<li><strong>4 Dec 2026.</strong> ${inline('Premium and account age: X\'s post-embedding renderer writes the author\'s tier, bio, follower and following counts and join date into what the content model reads. "No Premium term" is now "no explicit Premium weight", and "no account-age logic" is now "no explicit account-age rule" (C10, C14, H1, H10).')}</li>
<li><strong>4 Dec 2026.</strong> ${inline('The daily routine is now 15 focused minutes for Nick, Luka and Bojan, with Jovan and the company account carrying the volume, plus the Belgrade posting window. Checklists updated to match.')}</li>
<li><strong>4 Dec 2026.</strong> ${inline('New: practitioner tactics in the operating plan, labelled anecdotal (Rob Hallam, Dickie Bush, via Luka\'s research).')}</li>
<li><strong>4 Dec 2026.</strong> ${inline('New tool: SuperX, verdict Maybe.')}</li>
<li><strong>4 Dec 2026.</strong> The presentation deck is at <a href="deck/">deck/</a>.</li>
<li><strong>4 Dec 2026.</strong> ${inline('From Jovan\'s slide review: the operating plan now explains who sees each kind of post, where each founder starts, the next 7 days, the reply list, sequences, seven mistakes, what Premium gives, the company account proposal and how we find Spaces. The research page adds six self-reported cases comparing views with results.')}</li>
</ul>
<h2>Sources</h2>
<p>${inline(srcIntro)}</p>
</div>
${groups}`;
  return shell('sources.html', body, {
    lede: 'How the report grades its evidence, what it concludes, and every source it used, grouped as in the report.',
  });
}

// ---------- Write ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets/fonts'), { recursive: true });
const pages = {
  'index.html': pageOverview, 'how-x-works.html': pageHowX, 'x-rules.html': pageRules, 'research.html': pageResearch,
  'hypotheses.html': pageHypotheses, 'plan.html': pagePlan, 'lukas-plan.html': pageLuka, 'measurement.html': pageMeasurement,
  'tools.html': pageTools, 'checklists.html': pageChecklists, 'claims.html': pageClaims, 'sources.html': pageSources,
};
for (const [slug, fn] of Object.entries(pages)) fs.writeFileSync(path.join(OUT, slug), fn());
fs.copyFileSync(path.join(ROOT, 'src/site.css'), path.join(OUT, 'assets/site.css'));
fs.copyFileSync(path.join(ROOT, 'src/site.js'), path.join(OUT, 'assets/site.js'));
fs.copyFileSync(path.join(ROOT, 'src/favicon.svg'), path.join(OUT, 'assets/favicon.svg'));
for (const f of fs.readdirSync(path.join(ROOT, 'src/fonts'))) fs.copyFileSync(path.join(ROOT, 'src/fonts', f), path.join(OUT, 'assets/fonts', f));
// The presentation deck is hand-written in src/deck/ and served at deck/.
fs.cpSync(path.join(ROOT, 'src/deck'), path.join(OUT, 'deck'), { recursive: true });
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log('Built', Object.keys(pages).length, 'pages into docs/');
console.log('Removed repeated heading sentences:', dedupeHeadings.removed);
