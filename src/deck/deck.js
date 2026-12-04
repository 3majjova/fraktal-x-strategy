// Fraktal on X deck: navigation, scaling, notes, overview. No dependencies.
(function () {
  'use strict';
  var W = 1600, H = 900;
  var root = document.documentElement;
  var stage = document.getElementById('stage');
  var viewport = document.getElementById('viewport');
  var slides = Array.prototype.slice.call(stage.querySelectorAll('.slide'));
  var N = slides.length;
  var bar = document.querySelector('#progress i');
  var notesBody = document.getElementById('notes-body');
  var notesN = document.getElementById('notes-n');
  var overview = document.getElementById('overview');
  var menu = document.getElementById('menu');
  var cur = -1;
  var pad = function (n) { return String(n).padStart(2, '0'); };

  // Footer on every slide: brand, proof links, counter. Proof links open in a new tab.
  slides.forEach(function (s, i) {
    var f = document.createElement('footer');
    f.className = 'sf';
    var proofs = s.querySelector('.proofs');
    f.innerHTML = '<span class="mark"><img src="../assets/favicon.svg" alt="">Fraktal on X</span>';
    if (proofs) f.appendChild(proofs);
    var num = document.createElement('span');
    num.className = 'num';
    num.textContent = pad(i + 1) + ' / ' + pad(N);
    f.appendChild(num);
    s.appendChild(f);
    s.querySelectorAll('a.proof, .url a[href^="../"]').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; });
    s.setAttribute('aria-roledescription', 'slide');
    s.id = 's' + (i + 1);
  });

  // Phone: reflow the slide instead of shrinking a 16:9 stage until it is unreadable.
  var mqReflow = window.matchMedia('(max-width: 760px)');
  function fit() {
    root.classList.toggle('reflow', mqReflow.matches);
    if (mqReflow.matches) { stage.style.removeProperty('--s'); return; }
    var r = viewport.getBoundingClientRect();
    var s = Math.min(r.width / W, r.height / H);
    stage.style.setProperty('--s', s.toFixed(4));
  }

  function go(n, opts) {
    n = Math.max(0, Math.min(N - 1, n));
    if (n === cur && !(opts && opts.force)) return;
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === n);
      s.classList.toggle('prev', i < n);
      s.setAttribute('aria-hidden', i === n ? 'false' : 'true');
      if ('inert' in s) s.inert = i !== n;
    });
    cur = n;
    bar.style.width = ((n + 1) / N * 100) + '%';
    var notes = slides[n].querySelector('.notes');
    notesBody.innerHTML = notes ? notes.innerHTML : '<p>No notes.</p>';
    notesN.textContent = pad(n + 1) + ' / ' + pad(N);
    var h = '#' + (n + 1);
    if (location.hash !== h) history.replaceState(null, '', h);
    if (root.classList.contains('reflow')) viewport.scrollTop = 0;
    document.title = (n === 0 ? 'Fraktal on X: the deck' : slides[n].getAttribute('aria-label') + ' · Fraktal on X deck');
  }
  var next = function () { go(cur + 1); };
  var prev = function () { go(cur - 1); };
  function fromHash() {
    var m = /^#(\d+)$/.exec(location.hash);
    return m ? parseInt(m[1], 10) - 1 : 0;
  }

  // Notes
  function toggleNotes(force) {
    var on = typeof force === 'boolean' ? force : !root.classList.contains('notes-open');
    root.classList.toggle('notes-open', on);
    root.style.setProperty('--notes-h', on ? (root.classList.contains('reflow') ? '42vh' : '26vh') : '0px');
    try { localStorage.setItem('deck-notes', on ? '1' : '0'); } catch (e) {}
    fit();
  }

  // Overview
  var built = false;
  function buildOverview() {
    var og = overview.querySelector('.og');
    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'th';
      b.setAttribute('aria-label', 'Slide ' + (i + 1) + ': ' + s.getAttribute('aria-label'));
      var inner = document.createElement('div');
      inner.className = 'inner';
      var c = s.cloneNode(true);
      c.removeAttribute('id'); c.classList.add('active'); c.classList.remove('prev'); c.removeAttribute('aria-hidden');
      if ('inert' in c) c.inert = true;
      c.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
      c.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
      inner.appendChild(c);
      b.appendChild(inner);
      var l = document.createElement('span'); l.className = 'lbl'; l.textContent = pad(i + 1);
      b.appendChild(l);
      b.addEventListener('click', function () { toggleOverview(false); go(i); });
      og.appendChild(b);
    });
    built = true;
  }
  function sizeThumbs() {
    overview.querySelectorAll('.th').forEach(function (t) {
      t.querySelector('.inner').style.transform = 'scale(' + (t.clientWidth / W) + ')';
    });
  }
  function toggleOverview(force) {
    var on = typeof force === 'boolean' ? force : !root.classList.contains('overview-open');
    if (on && !built) buildOverview();
    root.classList.toggle('overview-open', on);
    if (on) {
      sizeThumbs();
      overview.querySelectorAll('.th').forEach(function (t, i) { t.classList.toggle('cur', i === cur); });
      var c = overview.querySelectorAll('.th')[cur];
      if (c) { c.focus(); c.scrollIntoView({ block: 'nearest' }); }
    }
  }

  function fullscreen() {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    var el = document.documentElement;
    (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el);
  }

  // Keyboard
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    var k = e.key;
    if (root.classList.contains('overview-open')) {
      if (k === 'Escape' || k === 'o' || k === 'O') { e.preventDefault(); toggleOverview(false); }
      return;
    }
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey) || k === 'ArrowDown' && !root.classList.contains('reflow')) { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey) || k === 'ArrowUp' && !root.classList.contains('reflow')) { e.preventDefault(); prev(); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(N - 1); }
    else if (k === 'f' || k === 'F') { e.preventDefault(); fullscreen(); }
    else if (k === 'n' || k === 'N') { e.preventDefault(); toggleNotes(); }
    else if (k === 'o' || k === 'O') { e.preventDefault(); toggleOverview(true); }
    else if (k === 'Escape' && menu.open) { menu.open = false; }
  });

  // Click or tap the left or right edge.
  viewport.addEventListener('click', function (e) {
    if (e.target.closest('a, button, summary, details, input, label')) return;
    if (window.getSelection && String(window.getSelection())) return;
    var x = e.clientX / window.innerWidth;
    if (x < 0.2) prev(); else if (x > 0.8) next();
  });

  // Swipe
  var sx = null, sy = null;
  viewport.addEventListener('touchstart', function (e) { var p = e.changedTouches[0]; sx = p.clientX; sy = p.clientY; }, { passive: true });
  viewport.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var p = e.changedTouches[0], dx = p.clientX - sx, dy = p.clientY - sy;
    sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { if (dx < 0) next(); else prev(); }
  }, { passive: true });

  // Menu
  menu.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var a = b.getAttribute('data-act');
    menu.open = false;
    if (a === 'notes') toggleNotes();
    else if (a === 'overview') toggleOverview(true);
    else if (a === 'fullscreen') fullscreen();
  });
  document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });

  window.addEventListener('hashchange', function () { go(fromHash()); });
  window.addEventListener('resize', function () { fit(); if (root.classList.contains('overview-open')) sizeThumbs(); });
  if (mqReflow.addEventListener) mqReflow.addEventListener('change', fit);
  window.addEventListener('beforeprint', function () { root.classList.remove('reflow'); });
  window.addEventListener('afterprint', fit);

  fit();
  go(fromHash(), { force: true });
  try { if (localStorage.getItem('deck-notes') === '1') toggleNotes(true); } catch (e) {}

  // One-time keyboard hint
  var hint = document.getElementById('hint');
  var seen = false;
  try { seen = localStorage.getItem('deck-hint') === '1'; } catch (e) {}
  if (!seen && !root.classList.contains('reflow')) {
    hint.classList.add('on');
    setTimeout(function () { hint.classList.remove('on'); }, 3200);
    try { localStorage.setItem('deck-hint', '1'); } catch (e) {}
  }
})();
