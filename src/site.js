// Fraktal on X: small progressive enhancements. The site works without this file.
(function () {
  'use strict';

  // Open a hypothesis card when the URL points at it.
  function openTarget() {
    var id = decodeURIComponent((location.hash || '').slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS') el.open = true;
  }
  window.addEventListener('hashchange', openTarget);
  openTarget();

  // Close the mobile menu after choosing a link.
  var menu = document.querySelector('details.menu');
  if (menu) {
    menu.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) menu.open = false;
    });
  }

  // Checklists: ticks persist per browser when storage is available.
  var PREFIX = 'fraktal-x-check:';
  function read(key) {
    try { return window.localStorage.getItem(PREFIX + key) === '1'; } catch (e) { return false; }
  }
  function write(key, on) {
    try {
      if (on) window.localStorage.setItem(PREFIX + key, '1');
      else window.localStorage.removeItem(PREFIX + key);
    } catch (e) { /* storage unavailable: ticks last for this visit only */ }
  }
  function updateProgress(section) {
    var boxes = section.querySelectorAll('input[type=checkbox]');
    var done = 0;
    for (var i = 0; i < boxes.length; i++) if (boxes[i].checked) done++;
    var out = section.querySelector('.progress');
    if (out) out.textContent = done + ' of ' + boxes.length + ' done';
  }
  var sections = document.querySelectorAll('[data-checklist]');
  for (var s = 0; s < sections.length; s++) {
    (function (section) {
      var boxes = section.querySelectorAll('input[type=checkbox]');
      for (var i = 0; i < boxes.length; i++) {
        var box = boxes[i];
        box.checked = read(box.id);
        box.addEventListener('change', function (e) {
          write(e.target.id, e.target.checked);
          updateProgress(section);
        });
      }
      var reset = section.querySelector('[data-reset]');
      if (reset) {
        reset.hidden = false;
        reset.addEventListener('click', function () {
          for (var j = 0; j < boxes.length; j++) { boxes[j].checked = false; write(boxes[j].id, false); }
          updateProgress(section);
        });
      }
      updateProgress(section);
    })(sections[s]);
  }
})();
