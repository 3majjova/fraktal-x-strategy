// Charts and the reach diagram. Marks are inline SVG; labels are HTML so they stay readable on a phone.
import { esc, fmt, inline, certBadge } from './lib.mjs';

const pct = (v, max) => Math.max(0, Math.min(100, (v / max) * 100));

export function barRow(label, value, max, o = {}) {
  const w = pct(Math.abs(value), max);
  const x = o.x != null ? o.x : 0;
  const val = o.valText || fmt(value);
  const ghost = o.ghost != null
    ? `<rect class="fill-ghost" x="0" y="2" width="${pct(o.ghost, max).toFixed(2)}%" height="12" rx="4"/>` : '';
  return `<div class="bar-row"><span class="lab">${o.labelHtml || esc(label)}</span>` +
    `<svg role="img" aria-label="${esc(label)}: ${esc(o.aria || val)}"><rect class="bg" x="0" y="2" width="100%" height="12" rx="4"/>` +
    ghost +
    `<rect class="${o.cls || 'fill-pos'}" x="${x.toFixed(2)}%" y="2" width="${w.toFixed(2)}%" height="12" rx="4"><title>${esc(label)}: ${esc(o.aria || val)}</title></rect>` +
    (o.zero != null ? `<line x1="${o.zero}%" x2="${o.zero}%" y1="-2" y2="18" stroke="rgba(255,255,255,.45)" stroke-width="1"/>` : '') +
    `</svg><span class="val">${esc(val)}</span></div>`;
}

export function axis(ticks, max, min = 0) {
  const spans = ticks.map((t, i) => {
    const p = ((t.v - min) / (max - min)) * 100;
    const cls = i === ticks.length - 1 && p > 96 ? ' class="end"' : '';
    return `<span${cls} style="left:${p.toFixed(2)}%">${esc(t.label)}</span>`;
  }).join('');
  return `<div class="axis" aria-hidden="true"><span></span><div class="ticks">${spans}</div><span class="pad"></span></div>`;
}

function caption({ claims, source, cert, text }) {
  return `<figcaption><div class="cap-row">${claims.map((c) => inline(c)).join(' ')} ${cert || ''}</div>` +
    `${inline(text)} <span class="src">Source: ${inline(source)}</span></figcaption>`;
}

// ---- X's default weights (C1, C2) ----
export function weightsChart() {
  const pos = [
    ['Copy link', 20], ['Reply', 5], ['Quote', 5], ['Share by DM', 5], ['Follow author', 4],
    ['Share', 2.118], ['Repost', 1], ['Like', 0.708], ['Open link', 0.2],
  ];
  const neg = [['Report', 234], ['Mute', 58.8], ['Not interested', 55.72], ['Block', 31.2]];
  const posRows = pos.map(([l, v]) => barRow(l, v, 20, {
    valText: String(v),
    ghost: l === 'Reply' ? 20 : null,
    aria: l === 'Reply' ? '5, or 20 for viewers who follow each other with the author (original posts)' : String(v),
  })).join('');
  const negRows = neg.map(([l, v]) => barRow(l, v, 250, { cls: 'fill-neg', valText: '−' + v, aria: '−' + v })).join('') +
    barRow('Copy link, for scale', 20, 250, { valText: '+20', aria: '+20, the largest positive weight, on the same scale' });
  return `<figure aria-labelledby="fig-weights">
<h4 id="fig-weights">X's default action weights</h4>
<div class="sub">Two panels on two different scales. The bottom panel repeats the largest positive weight on the penalty scale so the gap stays visible.</div>
<div class="chart-panel"><h5>Positive actions, scale 0 to 20</h5><div class="chart">${posRows}${axis([{ v: 0, label: '0' }, { v: 5, label: '5' }, { v: 10, label: '10' }, { v: 15, label: '15' }, { v: 20, label: '20' }], 20)}</div>
<p class="chart-note">Dashed outline on Reply: since July 2026 the reply weight on an author's original posts is 20 (5 plus a boost of 15) for viewers who follow each other with the author (${inline('C7')}). Weighted 0: profile clicks and every video-specific head.</p></div>
<div class="chart-panel" style="margin-top:22px"><h5>Penalties, scale 0 to 250 (shown as size; all are negative)</h5><div class="chart">${negRows}${axis([{ v: 0, label: '0' }, { v: 125, label: '125' }, { v: 250, label: '250' }], 250)}</div></div>
${caption({
    claims: ['C1', 'C2', 'C7', 'C23'],
    cert: certBadge('High') + ' <span class="typefull">for the defaults;</span> ' + certBadge('Medium') + ' <span class="typefull">for any one viewer</span>',
    text: 'Defaults mirrored from production on 1 December 2026. A weight multiplies each viewer\'s predicted probability of that action. The weights are not exchange rates: X\'s own comment says a report is more than 1,000 times rarer than a like.',
    source: '[param.rs](https://github.com/xai-org/x-algorithm/blob/main/home-mixer/params/param.rs#L472-L581), [penalties](https://github.com/xai-org/x-algorithm/blob/main/home-mixer/params/param.rs#L583-L631), [open link](https://github.com/xai-org/x-algorithm/blob/main/home-mixer/params/param.rs#L505), [weight comment](https://github.com/xai-org/x-algorithm/blob/main/home-mixer/params/param.rs#L443-L471)',
  })}
</figure>`;
}

// ---- Buffer: median impressions per post by tier (C28) ----
export function bufferChart() {
  const rows = [
    ['Regular account', 100, 'under 100', 'fill-muted'],
    ['Premium', 600, 'about 600', 'fill-pos'],
    ['Premium+', 1550, 'above 1,550', 'fill-pos'],
  ].map(([l, v, t, c]) => barRow(l, v, 1600, { valText: t, cls: c })).join('');
  return `<figure aria-labelledby="fig-buffer">
<h4 id="fig-buffer">Median impressions per post, by subscription tier</h4>
<div class="sub">Buffer, 18.8 million posts from 71,000 accounts, August 2024 to August 2025. Observational, no follower control.</div>
<div class="chart">${rows}${axis([{ v: 0, label: '0' }, { v: 800, label: '800' }, { v: 1600, label: '1,600' }], 1600)}</div>
<p class="chart-note">Bars stop at the bound Buffer reports: "under 100" is drawn to 100 and "above 1,550" to 1,550.</p>
${caption({
    claims: ['C28'],
    cert: certBadge('High') + ' <span class="typefull">descriptive;</span> ' + certBadge('Low') + ' <span class="typefull">causal</span>',
    text: 'Buffer\'s own data scientist flags that Premium accounts may simply have more followers, and the data covers only posts scheduled through Buffer, not replies typed in the app. The 2026 ranking code has no explicit Premium weight (C10). {Updated 4 Dec 2026}',
    source: '[Buffer](https://buffer.com/resources/x-premium-review/); [Winternheimer](https://symphonious-shortbread-cd2770.netlify.app/posts/x-premium-engagement/)',
  })}
</figure>`;
}

// ---- Berger & Milkman (C35) ----
export function bergerChart() {
  const min = -20, max = 40, span = max - min, zero = ((0 - min) / span) * 100;
  const data = [['Anger', 34], ['Practical value', 30], ['Awe', 30], ['Interest', 25], ['Surprise', 14], ['Sadness', -16]];
  const rows = data.map(([l, v]) => {
    const w = (Math.abs(v) / span) * 100;
    const x = v >= 0 ? zero : zero - w;
    return barRow(l, v, span, { x, valText: (v > 0 ? '+' : '−') + Math.abs(v) + '%', cls: v >= 0 ? 'fill-pos' : 'fill-cool', zero: zero.toFixed(2) });
  }).join('');
  return `<figure aria-labelledby="fig-berger">
<h4 id="fig-berger">What made New York Times articles more likely to be most-emailed</h4>
<div class="sub">Change in the chance of making the most-emailed list for one standard deviation more of each quality.</div>
<div class="chart">${rows}${axis([{ v: -20, label: '−20%' }, { v: 0, label: '0' }, { v: 20, label: '+20%' }, { v: 40, label: '+40%' }], max, min)}</div>
${caption({
    claims: ['C35'],
    cert: certBadge('High') + ' <span class="typefull">finding;</span> ' + certBadge('Medium') + ' <span class="typefull">transfer to X</span>',
    text: 'Peer-reviewed. The setting is news articles shared by email, not posts on X. Practical value spread as well as awe and close to anger.',
    source: '[Berger & Milkman 2012](https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf)',
  })}
</figure>`;
}

// ---- Pew platform use (C39) ----
export function pewChart() {
  const row = (l, v, x) => barRow(l, v, 60, { valText: v + '%', cls: x ? 'fill-pos' : 'fill-muted' });
  return `<figure aria-labelledby="fig-pew">
<h4 id="fig-pew">Share of US adults who use each platform, 2026</h4>
<div class="sub">X is highlighted. Pew Research Center probability survey.</div>
<div class="chart">
<div class="group-label">All US adults</div>
${row('LinkedIn', 31)}${row('Reddit', 25)}${row('X', 18, true)}
<div class="group-label">College graduates</div>
${row('LinkedIn', 51)}${row('X', 22, true)}
${axis([{ v: 0, label: '0%' }, { v: 20, label: '20%' }, { v: 40, label: '40%' }, { v: 60, label: '60%' }], 60)}
</div>
${caption({
    claims: ['C39'],
    cert: certBadge('High'),
    text: 'US only. X is a niche channel overall, though the AI conversation concentrates there (C40).',
    source: '[Pew fact sheet](https://www.pewresearch.org/internet/fact-sheet/social-media/)',
  })}
</figure>`;
}

// ---- Case-study view counts, log scale (C46) ----
export function casesChart() {
  const lo = 4, hi = 7; // 10k to 10M
  const pos = (v) => ((Math.log10(v) - lo) / (hi - lo)) * 100;
  const row = (l, v) => {
    const p = pos(v).toFixed(2);
    return `<div class="bar-row"><span class="lab">${esc(l)}</span><svg role="img" aria-label="${esc(l)}: ${fmt(v)} views"><rect class="bg" x="0" y="7" width="100%" height="2" rx="1"/><line x1="0" x2="${p}%" y1="8" y2="8" stroke="rgba(249,115,22,.55)" stroke-width="2"/><circle cx="${p}%" cy="8" r="6" fill="#f97316" stroke="#10121f" stroke-width="2"><title>${esc(l)}: ${fmt(v)} views</title></circle></svg><span class="val">${fmt(v)}</span></div>`;
  };
  return `<figure aria-labelledby="fig-cases">
<h4 id="fig-cases">Views on verified case-study posts</h4>
<div class="sub">Log scale: each gridline is ten times the one before. Counters read on 2 December 2026.</div>
<div class="chart">
<div class="group-label">Treg, same founder account</div>
${row('First framing (day one)', 12922)}${row('Reframed as "OpenRouter for tools"', 623163)}
<div class="group-label">Lovable</div>
${row('Company launch film', 232919)}${row('Founder\'s "$4m ARR in 4 weeks" thread', 1211957)}${row('Founder\'s joke post about Figma', 4123682)}
<div class="group-label">Aside</div>
${row('Film by the CEO (9,179 followers)', 1715966)}
<div class="group-label">Claude Code</div>
${row('Boris Cherny\'s how-I-use-it thread', 8255708)}
${axis([{ v: 4, label: '10k' }, { v: 5, label: '100k' }, { v: 6, label: '1M' }, { v: 7, label: '10M' }], hi, lo)}
</div>
${caption({
    claims: ['C46', 'C45'],
    cert: certBadge('High') + ' <span class="typefull">for the counts;</span> ' + certBadge('Low') + ' <span class="typefull">causal</span>',
    text: 'Every case is a survivor, chosen because it worked. No case publishes how many views became sign-ups or downloads. Boris Cherny\'s thread also had a 1.24% bookmark rate.',
    source: '[Treg day one](https://x.com/jasonzhou1993/status/2078081781786423462), [Treg reframe](https://x.com/jasonzhou1993/status/2087138389770514867), [Lovable film](https://x.com/Lovable/status/1859507339319267744), [thread](https://x.com/antonosika/status/1870554039462814013), [Figma post](https://x.com/antonosika/status/1912147137728589915), [Aside film](https://x.com/hyojun_at/status/2069497198879048131), [Boris Cherny](https://x.com/bcherny/status/2007179832300581177)',
  })}
</figure>`;
}

// ---- Reach diagram (C3, C4, C5, C8, C11, C12) ----
function wrap(text, max) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w;
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines;
}
function textBlock(x, y, text, max, cls = 'd-t', lh = 16) {
  const lines = wrap(text, max);
  const t = `<text x="${x}" y="${y}" class="${cls}">` + lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join('') + '</text>';
  return { svg: t, h: lines.length * lh };
}

export function reachDiagram() {
  const W = 400;
  let out = '';
  let y = 14;
  // Post types
  out += `<text x="${W / 2}" y="${y + 4}" class="d-h" text-anchor="middle">A post goes out as one of four kinds</text>`;
  y += 18;
  const chips = [['Original', 'ok'], ['Quote post', 'ok'], ['Reply', 'no'], ['Repost', 'no']];
  chips.forEach(([l, k], i) => {
    const x = 8 + i * 97;
    out += `<rect x="${x}" y="${y}" width="90" height="30" rx="8" class="${k === 'ok' ? 'd-chip-ok' : 'd-chip'}"/><text x="${x + 45}" y="${y + 20}" text-anchor="middle" class="d-t">${l}</text>`;
  });
  y += 30;
  // arrows to lanes
  const laneY = y + 34;
  out += `<path d="M100 ${y + 4} V ${y + 16} H 100 V ${laneY - 6}" class="d-arrow" marker-end="url(#arr)"/>`;
  out += `<path d="M300 ${y + 4} V ${laneY - 6}" class="d-arrow" marker-end="url(#arr)"/>`;
  out += `<path d="M53 ${y} V ${y + 10} H 347 V ${y}" class="d-line"/><path d="M150 ${y} V ${y + 10} M250 ${y} V ${y + 10}" class="d-line"/>`;
  y = laneY;
  // Left lane: followers
  const L = { x: 8, w: 188 }, R = { x: 204, w: 188 };
  let ly = y + 50;
  const lsvg = [];
  for (const [, txt, max, cls, dx] of [[0, 'All four kinds can appear.', 27, 'd-t', 12], [1, 'In-network replies and reposts are discounted (0.75 by default, a value X does not mirror).', 27, 'd-s', 12]]) {
    const b = textBlock(L.x + dx, ly, txt, max, cls); lsvg.push(b.svg); ly += b.h + 8;
  }
  let ry = y + 50;
  const rsvg = [];
  const rItems = [
    ['Filtered before scoring:', 27, 'd-t', 12, null],
    ['Replies and reposts from accounts the viewer does not follow are removed.', 23, 'd-s', 32, 'x'],
    ['Original posts and quote posts pass.', 23, 'd-s', 32, 'ok'],
    ['One post per conversation survives, so only a thread\'s first post can travel.', 27, 'd-s', 12, null],
  ];
  for (const [txt, max, cls, dx, mark] of rItems) {
    const b = textBlock(R.x + dx, ry, txt, max, cls);
    if (mark === 'x') rsvg.push(`<g class="d-x"><circle cx="${R.x + 20}" cy="${ry - 4}" r="7"/><path d="M${R.x + 17} ${ry - 7} l6 6 M${R.x + 23} ${ry - 7} l-6 6"/></g>`);
    if (mark === 'ok') rsvg.push(`<g class="d-ok"><circle cx="${R.x + 20}" cy="${ry - 4}" r="7"/><path d="M${R.x + 16.5} ${ry - 4} l2.5 2.5 l4.5 -5"/></g>`);
    rsvg.push(b.svg); ry += b.h + 8;
  }
  const laneH = Math.max(ly, ry) - y + 6;
  out += `<rect x="${L.x}" y="${y}" width="${L.w}" height="${laneH}" rx="12" class="d-lane"/>`;
  out += `<rect x="${R.x}" y="${y}" width="${R.w}" height="${laneH}" rx="12" class="d-lane-hot"/>`;
  out += `<text x="${L.x + 12}" y="${y + 22}" class="d-k">FOLLOWERS (IN-NETWORK)</text>`;
  out += `<text x="${R.x + 12}" y="${y + 22}" class="d-k d-k-hot">STRANGERS (OUT-OF-NETWORK)</text>`;
  out += lsvg.join('') + rsvg.join('');
  y += laneH + 16;
  // Cold start
  const cs = textBlock(20, y + 44, 'Authors under 50,000 followers get a lift on original posts in the first 2 hours or first 200 impressions. It only promotes a post some source already retrieved.', 56, 'd-s');
  out += `<rect x="8" y="${y}" width="384" height="${cs.h + 56}" rx="12" class="d-box-ember"/>`;
  out += `<text x="20" y="${y + 24}" class="d-k d-k-hot">COLD-START PUSH</text>` + cs.svg;
  y += cs.h + 56 + 16;
  // Life timeline (to scale: 2 of 48 hours)
  const x0 = 20, x1 = 380, sc = (h) => x0 + ((x1 - x0) * h) / 48;
  out += `<text x="20" y="${y + 14}" class="d-k">A POST'S LIFE IN FOR YOU (TO SCALE)</text>`;
  y += 52;
  out += `<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" class="d-axis"/>`;
  out += `<rect x="${x0}" y="${y - 7}" width="${(sc(2) - x0).toFixed(1)}" height="14" rx="3" class="d-push"/>`;
  [0, 12, 24, 36, 48].forEach((h) => { out += `<line x1="${sc(h)}" x2="${sc(h)}" y1="${y - 5}" y2="${y + 5}" class="d-axis"/>`; });
  out += `<text x="${x0}" y="${y + 24}" class="d-s">0 h</text><text x="${sc(24)}" y="${y + 24}" class="d-s" text-anchor="middle">24 h</text><text x="${x1}" y="${y + 24}" class="d-s" text-anchor="end">48 h: leaves For You</text>`;
  out += `<text x="${sc(2) + 6}" y="${y - 12}" class="d-s d-hot">push window: 2 h or 200 impressions</text>`;
  y += 46;
  // Replies under the parent
  const head = textBlock(20, y + 44, 'Strangers see a reply only under the post it answers. Under big accounts, replies are policed:', 56, 'd-t');
  let yy = y + 44 + head.h + 10;
  const r1s = textBlock(34, yy, 'Parent or root author above 250,000 followers: a Grok model scores every reply. A score of 0 adds a label that drops the reply from non-followers\' notifications, and the lowest score sticks. New accounts have no exemption.', 52, 'd-s');
  const dot1 = `<circle cx="24" cy="${yy - 4}" r="3" class="d-dot"/>`;
  yy += r1s.h + 10;
  const r2s = textBlock(34, yy, 'Root author with 180,000 followers or more: a coordinated-reply check on chains at least two levels deep. Two or more flagged replies each get 0.', 52, 'd-s');
  const dot2 = `<circle cx="24" cy="${yy - 4}" r="3" class="d-dot"/>`;
  yy += r2s.h;
  const boxH = yy - y + 10;
  out += `<rect x="8" y="${y}" width="384" height="${boxH}" rx="12" class="d-box-err"/>`;
  out += `<text x="20" y="${y + 24}" class="d-k d-k-err">REPLIES</text>` + head.svg + dot1 + r1s.svg + dot2 + r2s.svg;
  y += boxH + 10;
  const H = Math.ceil(y);
  return `<figure aria-labelledby="fig-reach">
<h4 id="fig-reach">How a post reaches people in X's 2026 ranker</h4>
<div class="sub">Read top to bottom. Built from X's published code.</div>
<div class="diagram"><svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="fig-reach fig-reach-desc"><desc id="fig-reach-desc">Original posts and quote posts can reach both followers and strangers. Replies and reposts from accounts a viewer does not follow are removed before scoring. Authors under 50,000 followers get a push in a post's first 2 hours or 200 impressions. Posts leave For You after 48 hours. Under accounts above 250,000 followers a Grok model scores every reply; under accounts with 180,000 or more followers a coordinated-reply check runs.</desc>
<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#8b91aa"/></marker></defs>
${out}</svg></div>
${caption({
    claims: ['C3', 'C4', 'C5', 'C8', 'C11', 'C12'],
    cert: certBadge('High') + ' <span class="typefull">for the code logic</span>',
    text: 'Defaults as published; production can override them per viewer and per experiment. The 0.75 discount lives in vm-ranker, whose values are not mirrored from production.',
    source: '[oon_retweet_reply_filter.rs](https://github.com/xai-org/x-algorithm/blob/main/home-mixer/filters/oon_retweet_reply_filter.rs#L9-L30), [dedup_conversation_filter.rs](https://github.com/xai-org/x-algorithm/blob/main/home-mixer/filters/dedup_conversation_filter.rs#L8-L49), [param.rs](https://github.com/xai-org/x-algorithm/blob/main/home-mixer/params/param.rs#L742-L821), [age_filter.rs](https://github.com/xai-org/x-algorithm/blob/main/home-mixer/filters/age_filter.rs#L17-L31), [task_filter.py](https://github.com/xai-org/x-algorithm/blob/main/grox/flows/reply_spam/task_filter.py#L185-L230), [classifier_coordinated_spam.py](https://github.com/xai-org/x-algorithm/blob/134239ebb5/grox/flows/reply_spam/classifier_coordinated_spam.py)',
  })}
</figure>`;
}

// ---- Views and results, six self-reported cases (C45), log scale ----
export function resultsChart() {
  const data = [
    ['Investor screenshot of a landing page, 4.5M views', 1 / 4.5e6 * 1e4, '0.002'],
    ['Football meme, 7.4M views', 1 / 7.4e6 * 1e4, '0.001'],
    ['Month-one build update, 40K views', 4 / 4e4 * 1e4, '1'],
    ['Product demo, 32K views', 26 / 3.2e4 * 1e4, '8'],
    ['Feature announcement, 17K views', 20 / 1.7e4 * 1e4, '12'],
    ['AI dev tool post before it existed, 250K views', 750 / 2.5e5 * 1e4, '30'],
  ];
  const pos = (v) => ((Math.log10(v) + 3) / 5) * 100;
  const rows = data.map(([l, v, t]) => barRow(l, pos(v), 100, { valText: t, aria: t + ' per 10,000 views' })).join('');
  const ticks = [0.001, 0.01, 0.1, 1, 10, 100].map((v) => ({ v: pos(v), label: String(v) }));
  return `<figure aria-labelledby="fig-results">
<h4 id="fig-results">Results per 10,000 views</h4>
<div class="sub">Log scale: each step is ten times the last. Results are customers, sign-ups or waitlist sign-ups, as each founder reported them.</div>
<div class="chart">${rows}${axis(ticks, 100)}</div>
${caption({
    claims: ['C45'],
    cert: certBadge('Low'),
    text: 'Self-reported, we couldn\'t verify them. No case study in our research measures X views against downloads.',
    source: 'Indie Hackers posts and Rob Hallam\'s interviews, listed in the table below',
  })}
</figure>`;
}
