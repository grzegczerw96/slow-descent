// OKO 2: subtitles follow the film's own clock, so they can never run ahead of a film that is still loading.
(() => {
  const film = document.getElementById('film'), subs = [...document.querySelectorAll('.sub')], parts = [...document.querySelectorAll('.parts button')], pause = document.querySelector('.pause');
  // [from, to] in seconds of the film. A line leaves completely (.45 s) before the next one comes.
  const AT = [[0, 4.2], [4.9, 7.4], [8.1, 12.1], [12.6, 14.2], [14.7, 17.8], [18.3, 20.1], [20.6, 24.0]];
  const PART = [4.85, 12.55, 18.25];
  let now = -1;
  const show = i => { if (i === now) return; now = i; subs.forEach((s, k) => s.classList.toggle('on', k === i)); const p = i < 1 ? -1 : (i - 1) >> 1; parts.forEach((b, k) => b.classList.toggle('on', k === p)); };
  const tick = () => { const t = film.currentTime, d = film.duration || 99; show(AT.findIndex(a => t >= a[0] && t < Math.min(a[1], d - .5))); requestAnimationFrame(tick); };
  if (Oko.still) {
    // no movement: a part shows its question and answer together
    document.documentElement.classList.add('still'); pause.style.visibility = 'hidden'; show(0);
    parts.forEach((b, k) => b.addEventListener('click', () => { subs.forEach((s, i) => s.classList.toggle('on', i === 2 * k + 1 || i === 2 * k + 2)); parts.forEach(x => x.classList.toggle('on', x === b)); }));
  } else {
    requestAnimationFrame(tick);
    const play = on => { film.held = !on; on ? film.play().catch(() => {}) : film.pause(); pause.textContent = on ? 'Zatrzymaj film' : 'Odtwórz film'; };
    pause.addEventListener('click', () => play(!!film.held));
    parts.forEach((b, k) => b.addEventListener('click', () => { if (film.readyState) { film.currentTime = PART[k]; play(true); } }));
  }
  const nav = document.querySelector('.nav');
  new IntersectionObserver(es => nav.classList.toggle('solid', !es[0].isIntersecting), { rootMargin: '-72px 0px 0px 0px' }).observe(document.querySelector('.stage'));
  Oko.films(); Oko.arrive();
  Oko.scroll(el => el.id === 'gora' ? 0 : el.getBoundingClientRect().top + scrollY - (el.classList.contains('safe') ? 0 : 0));
})();
