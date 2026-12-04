// Markdown helpers for the Fraktal on X site. No dependencies.

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CLAIM_MAX = 51;
const HYP_MAX = 10;

const CERT = { High: 'b-high', Medium: 'b-medium', Low: 'b-low', Unknown: 'b-unknown' };
export const certBadge = (w) => `<span class="b ${CERT[w]}">${w}</span>`;

export function verdictClass(text) {
  const t = text.toLowerCase();
  if (/^needs rewriting|^avoid/.test(t)) return 'v-bad';
  if (/^partly|^change|^maybe/.test(t)) return 'v-mid';
  if (/^add|^validate/.test(t)) return 'v-new';
  return 'v-good'; // holds, keep, use, settled
}
export const verdictBadge = (label) => `<span class="v ${verdictClass(label)}">${esc(label)}</span>`;
export const ourRead = '<span class="lbl">Our read</span>';
export const ourCall = '<span class="lbl">Our call</span>';

// Link claim and hypothesis IDs in already-escaped text.
function linkIds(s) {
  return s.replace(/\b([CH])(\d{1,2})\b/g, (m, k, n) => {
    const num = Number(n);
    if (k === 'C' && num >= 1 && num <= CLAIM_MAX) return `<a class="cid" href="claims.html#C${num}">C${num}</a>`;
    if (k === 'H' && num >= 1 && num <= HYP_MAX) return `<a class="cid" href="hypotheses.html#H${num}">H${num}</a>`;
    return m;
  });
}

// Inline markdown: code, links, bold, italics, plus site conventions.
export function inline(src, opts = {}) {
  const ph = [];
  const keep = (h) => { ph.push(h); return `\u0000${ph.length - 1}\u0000`; };
  let s = String(src);
  s = s.replace(/`([^`]+)`/g, (m, c) => keep(`<code>${esc(c)}</code>`));
  s = s.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, (m, t, u) =>
    keep(`<a class="ext" href="${esc(u)}" rel="noopener">${esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</a>`));
  if (opts.verdicts) {
    s = s.replace(/\*\*(Use|Maybe|Avoid|use|maybe|avoid)\*\*/g, (m, w) => {
      const W = w[0].toUpperCase() + w.slice(1);
      return keep(verdictBadge(W));
    });
  }
  s = s.replace(/\{Updated (\d{1,2} [A-Z][a-z]{2} \d{4})\}/g, (m, d) => keep(`<span class="lbl upd">Updated ${d}</span>`));
  s = esc(s);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, '$1<em>$2</em>');
  s = s.replace(/Our call/g, () => keep(ourCall));
  if (opts.cert) s = s.replace(/\b(High|Medium|Low|Unknown)\b/g, (m) => keep(certBadge(m)));
  if (!opts.noIds) s = linkIds(s);
  // restore (placeholders can nest once)
  for (let i = 0; i < 3; i++) s = s.replace(/\u0000(\d+)\u0000/g, (m, n) => ph[Number(n)]);
  return s;
}

// ---- Document structure ----
export function section(md, title) {
  const lines = md.split('\n');
  const i = lines.findIndex((l) => /^#{1,6} /.test(l) && l.replace(/^#+ /, '').trim() === title);
  if (i < 0) throw new Error('Missing section: ' + title);
  const lvl = lines[i].match(/^#+/)[0].length;
  let j = i + 1;
  while (j < lines.length && !(/^#{1,6} /.test(lines[j]) && lines[j].match(/^#+/)[0].length <= lvl)) j++;
  return lines.slice(i + 1, j).join('\n').trim();
}
// Text before the first sub-heading.
export const intro = (text) => text.split(/\n#{1,6} /)[0].trim();

export function paragraphs(text) {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p && !p.startsWith('|') && !p.startsWith('#'));
}

export function splitCells(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
}
export function tables(text) {
  const out = [];
  let cur = null;
  for (const line of text.split('\n')) {
    if (line.trim().startsWith('|')) {
      const cells = splitCells(line);
      if (!cur) { cur = { head: cells, rows: [] }; out.push(cur); }
      else if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
      else cur.rows.push(cells);
    } else cur = null;
  }
  return out;
}

// Inference text is cut from mid-sentence, so start it with a capital letter.
export const capFirst = (t) => (/^`/.test(t) ? t : t.replace(/^([^A-Za-z0-9`]*)([a-z])/, (m, a, b) => a + b.toUpperCase()));

// Drop a paragraph's first sentence when it repeats the heading just above it, word for word.
export function dedupeHeadings(html) {
  const norm = (x) => x.replace(/<[^>]+>/g, '').replace(/&#39;|&apos;/g, "'").replace(/\s+/g, ' ').trim().replace(/\.$/, '').toLowerCase();
  return html.replace(/(<h([2-4])[^>]*>([\s\S]*?)<\/h\2>)((?:\s|<\/div>|<div class="prose">)*)<p>([\s\S]*?)<\/p>/g, (m, h, lvl, ht, gap, p) => {
    const sm = p.match(/^([^<]*?\.)\s+([\s\S]*)$/);
    if (!sm || norm(sm[1]) !== norm(ht)) return m;
    dedupeHeadings.removed.push(sm[1]);
    return `${h}${gap}<p>${sm[2]}</p>`;
  });
}
dedupeHeadings.removed = [];

// Paragraph with the report's "*Inference:*" split out into an "Our read" box.
export function para(text, opts = {}) {
  const parts = text.split('*Inference:*');
  let html = parts[0].trim() ? `<p>${inline(parts[0].trim(), opts)}</p>` : '';
  if (parts[1]) html += `<div class="ourread">${ourRead}<p>${inline(capFirst(parts[1].trim()), opts)}</p></div>`;
  return html;
}

const stripTags = (h) => h.replace(/<[^>]+>/g, '');

// Generic table renderer. Columns whose header says "(inference ...)" get an Our read label.
export function table(t, opts = {}) {
  const head = t.head.map((h) => {
    const inf = /\(inference/i.test(h);
    const clean = h.replace(/\s*\(inference[^)]*\)/i, '').trim();
    return { clean, inf: inf || (opts.infCols || []).includes(clean) };
  });
  const cell = opts.cell || ((i, txt) => inline(txt));
  const ths = head.map((h) => `<th scope="col">${esc(h.clean)}${h.inf ? ourRead : ''}</th>`).join('');
  const trs = t.rows.map((r) => '<tr>' + r.map((c, i) => {
    const h = head[i] || { clean: '' };
    const label = h.clean + (h.inf ? ' · our read' : '');
    return `<td data-label="${esc(label)}"${h.inf ? ' class="inf"' : ''}>${cell(i, c, r)}</td>`;
  }).join('') + '</tr>').join('\n');
  const minw = opts.minWidth ? ` style="min-width:${opts.minWidth}px"` : '';
  return `<div class="table-wrap stack" role="region" aria-label="${esc(opts.label || 'Table')}" tabindex="0"><table class="stack"${minw}><thead><tr>${ths}</tr></thead><tbody>\n${trs}\n</tbody></table></div>`;
}

// Generic block renderer for the operating plan.
export function blocks(text, opts = {}) {
  const lines = text.split('\n');
  let html = '';
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.trim().startsWith('|')) {
      const chunk = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) chunk.push(lines[i++]);
      html += table(tables(chunk.join('\n'))[0], { label: opts.tableLabel });
      continue;
    }
    if (/^(\s*)(-|\d+\.) /.test(line)) {
      const items = [];
      while (i < lines.length && /^(\s*)(-|\d+\.) /.test(lines[i])) {
        const m = lines[i].match(/^(\s*)(-|\d+\.) (.*)$/);
        items.push({ indent: m[1].length, ordered: m[2] !== '-', text: m[3] });
        i++;
      }
      html += renderList(items);
      continue;
    }
    if (/^\*\*[^*]+\*\*$/.test(line.trim())) {
      html += `<h4>${inline(line.trim().slice(2, -2))}</h4>`;
      i++;
      continue;
    }
    const chunk = [];
    while (i < lines.length && lines[i].trim() && !/^(\s*)(-|\d+\.) /.test(lines[i]) && !lines[i].trim().startsWith('|')) chunk.push(lines[i++].trim());
    html += para(chunk.join(' '));
  }
  return html;
}

function renderList(items) {
  const top = items.filter((x) => x.indent === 0);
  const tag = top[0] && top[0].ordered ? 'ol' : 'ul';
  let html = `<${tag}>`;
  let k = 0;
  while (k < items.length) {
    const it = items[k++];
    let sub = '';
    const nested = [];
    while (k < items.length && items[k].indent > 0) nested.push(items[k++]);
    if (nested.length) {
      const st = nested[0].ordered ? 'ol' : 'ul';
      sub = `<${st}>` + nested.map((n) => `<li>${inline(n.text)}</li>`).join('') + `</${st}>`;
    }
    html += `<li>${inline(it.text)}${sub}</li>`;
  }
  return html + `</${tag}>`;
}

export const fmt = (n) => Number(n).toLocaleString('en-US');
export { stripTags };
