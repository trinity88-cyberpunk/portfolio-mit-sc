document.querySelectorAll('.memory-album').forEach(album => {
  const frames = Array.from(album.querySelectorAll('.memory-frame'));
  const strip = album.querySelector('.memory-strip');
  const controls = album.querySelector('.memory-controls');
  const roll = controls.querySelector('[data-roll]');
  const thumbs = Array.from(strip.querySelectorAll('button'));
  let active = 0;
  let timer;
  function stop() {
    clearInterval(timer);
    timer = undefined;
    roll.textContent = 'Play slideshow';
    roll.setAttribute('aria-pressed', 'false');
  }
  function show(index) {
    active = (index + frames.length) % frames.length;
    frames.forEach((frame, i) => {
      frame.hidden = i !== active;
      thumbs[i].setAttribute('aria-pressed', String(i === active));
    });
    controls.querySelector('output').textContent = (active + 1) + ' / ' + frames.length;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      frames[active].animate?.([{opacity: .65}, {opacity: 1}], {duration: 220});
    }
  }
  function pick(index) { stop(); show(index); }
  thumbs.forEach((button, i) => button.addEventListener('click', () => pick(i)));
  controls.querySelector('[data-back]').addEventListener('click', () => pick(active - 1));
  controls.querySelector('[data-forward]').addEventListener('click', () => pick(active + 1));
  roll.addEventListener('click', () => {
    if (timer) { stop(); return; }
    roll.textContent = 'Pause slideshow';
    roll.setAttribute('aria-pressed', 'true');
    show(active + 1);
    timer = setInterval(() => show(active + 1), 7000);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  show(0);
  strip.hidden = false;
  controls.hidden = false;
});
