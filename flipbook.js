// Flip book. Markup: <div class="flip" data-pages="a.jpg,b.jpg,..." data-alt="Magazine name"></div>
// Page 1 is the cover (right-hand side). Click the right page to turn forward, the left page to go back.
// Arrow keys work when the book has focus. Without JavaScript, the <noscript> links next to it still open each page.
(function () {
  function build(el) {
    var pages = el.dataset.pages.split(',').map(function (s) { return s.trim(); });
    if (pages.length % 2) pages.push('');
    var alt = el.dataset.alt || 'Magazine page';
    var book = document.createElement('div');
    book.className = 'fb-book closed-front';
    book.tabIndex = 0;
    book.setAttribute('role', 'region');
    book.setAttribute('aria-label', alt + ', flip book. Use the arrow keys to turn pages.');
    var leaves = [];
    for (var i = 0; i < pages.length; i += 2) {
      var leaf = document.createElement('div');
      leaf.className = 'fb-leaf';
      [['front', pages[i], i + 1], ['back', pages[i + 1], i + 2]].forEach(function (p) {
        var img = document.createElement('img');
        img.className = 'fb-' + p[0];
        img.loading = p[2] <= 3 ? 'eager' : 'lazy';
        img.decoding = 'async';
        if (p[1]) { img.src = p[1]; img.alt = alt + ', page ' + p[2]; } else { img.alt = ''; }
        leaf.appendChild(img);
      });
      book.appendChild(leaf);
      leaves.push(leaf);
    }
    var at = 0; // number of turned leaves
    var controls = document.createElement('div');
    controls.className = 'controls';
    controls.innerHTML = '<button type="button" data-d="-1" aria-label="Previous page">‹ Back</button><span aria-live="polite"></span><button type="button" data-d="1" aria-label="Next page">Turn ›</button><a class="fb-zoom" target="_blank" rel="noopener">Full size ↗</a>';
    var status = controls.querySelector('span');
    var prev = controls.querySelector('[data-d="-1"]');
    var next = controls.querySelector('[data-d="1"]');
    var zoom = controls.querySelector('.fb-zoom');

    function render() {
      leaves.forEach(function (leaf, k) {
        var turned = k < at;
        leaf.classList.toggle('turned', turned);
        // turned leaves stack on the left with the latest on top; the rest stack on the right with the next one on top
        leaf.style.zIndex = turned ? k + 1 : leaves.length - k + 1;
      });
      book.classList.toggle('closed-front', at === 0);
      book.classList.toggle('closed-back', at === leaves.length);
      prev.disabled = at === 0;
      next.disabled = at === leaves.length;
      var shown = at === 0 ? 'Cover' : at === leaves.length ? 'Back cover' : 'Pages ' + (at * 2) + '–' + (at * 2 + 1);
      status.textContent = shown;
      // full-size link: the right-hand page, or the left one when the book is closed at the back
      var src = pages[at * 2] || pages[at * 2 - 1];
      zoom.href = src; zoom.setAttribute('aria-label', 'Open the current page full size');
    }
    function go(d) { at = Math.max(0, Math.min(leaves.length, at + d)); render(); }

    leaves.forEach(function (leaf, k) {
      leaf.addEventListener('click', function () { go(k < at ? -1 : 1); });
    });
    controls.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (b) go(+b.dataset.d);
    });
    book.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    });
    // swipe on touch screens
    var x0 = null;
    book.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    book.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    });

    el.appendChild(book);
    el.appendChild(controls);
    render();
  }
  function init() { document.querySelectorAll('.flip[data-pages]').forEach(build); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
