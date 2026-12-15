document.querySelectorAll('[data-flipbook]').forEach(book => {
  const first = Number(book.dataset.first);
  const last = Number(book.dataset.last);
  const page = book.querySelector('img');
  const previous = book.querySelector('[data-prev]');
  const next = book.querySelector('[data-next]');
  const number = book.querySelector('select');
  const status = book.querySelector('output');
  const title = book.dataset.title;
  let current = first;
  let animation;
  function show(target, direction = 1) {
    current = Math.max(first, Math.min(last, target));
    page.src = book.dataset.path + '/page-' + String(current).padStart(2, '0') + '.jpg';
    page.alt = title + ', page ' + (current - first + 1);
    previous.disabled = current === first;
    next.disabled = current === last;
    number.value = String(current);
    status.value = 'Page ' + (current - first + 1) + ' of ' + (last - first + 1);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && page.animate) {
      animation?.cancel();
      animation = page.animate([
        {opacity: 0.35, transform: 'perspective(1200px) rotateY(' + (direction * -8) + 'deg)'},
        {opacity: 1, transform: 'none'}
      ], {duration: 260, easing: 'ease-out'});
    }
  }
  previous.addEventListener('click', () => show(current - 1, -1));
  next.addEventListener('click', () => show(current + 1));
  number.addEventListener('change', () => show(Number(number.value)));
  book.addEventListener('keydown', event => {
    if (event.target === number || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const step = event.key === 'ArrowLeft' ? -1 : 1;
      show(current + step, step);
    }
  });
  book.querySelector('.flip-controls').hidden = false;
});
function openArchiveEntry() {
  const entry = document.getElementById(location.hash.slice(1));
  if (entry?.tagName === 'DETAILS') entry.open = true;
}
addEventListener('hashchange', openArchiveEntry);
openArchiveEntry();
