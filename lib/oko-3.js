// OKO 3: the wheel walks sideways. One pixel of scrolling is one pixel of the walk; nothing else moves the track.
(() => {
  const walk = document.querySelector('.walk'), track = document.querySelector('.track'), links = [...document.querySelectorAll('.nav nav a[href^="#"]')];
  let len = 0, stops = [];
  const measure = () => {
    len = Math.max(0, track.scrollWidth - innerWidth); walk.style.height = `${len + innerHeight}px`;
    stops = links.map(a => [a, document.getElementById(a.getAttribute('href').slice(1))]).map(([a, s]) => [a, s.offsetLeft, s.offsetLeft + s.offsetWidth]);
  };
  measure(); addEventListener('resize', measure); document.fonts.ready.then(measure);
  // a link brings its text to the middle of the window
  const where = el => el.id === 'gora' ? 0 : Math.min(len, Math.max(0, el.offsetLeft - Math.max(0, (innerWidth - el.offsetWidth) / 2)));
  Oko.films(); Oko.arrive();
  const s = Oko.scroll(where);
  let was = -1;
  const step = () => {
    const x = Math.min(len, Math.max(0, s.y()));
    if (x !== was) { was = x; track.style.transform = `translate3d(${-x}px,0,0)`; const mid = x + innerWidth / 2; stops.forEach(([a, from, to]) => a.classList.toggle('on', mid >= from && mid < to)); }
    requestAnimationFrame(step);
  };
  step();
  // keyboard: what receives focus is brought into view
  track.addEventListener('focusin', e => {
    const r = e.target.getBoundingClientRect(); if (r.left >= 24 && r.right <= innerWidth - 24) return;
    s.go(Math.min(len, Math.max(0, s.y() + r.left - innerWidth / 2)));
  });
  document.querySelector('.view').addEventListener('scroll', e => { e.target.scrollLeft = 0; });
})();
