// OKO 3: the wheel walks sideways; K pixels of the walk for each pixel of scrolling. Nothing else moves the track.
(() => {
  const walk = document.querySelector('.walk'), track = document.querySelector('.track'), links = [...document.querySelectorAll('.nav nav a[href^="#"]')];
  const K = 1.5;
  let len = 0, stops = [], rests = [];
  const measure = () => {
    document.documentElement.style.setProperty('--ww', `${Math.round(innerHeight * .54)}px`);   // whole pixels, so no hairline shows between the parts
    len = Math.max(0, track.scrollWidth - innerWidth); walk.style.height = `${len / K + innerHeight}px`;
    stops = links.map(a => [a, document.getElementById(a.getAttribute('href').slice(1))]).map(([a, s]) => [a, s.offsetLeft, s.offsetLeft + s.offsetWidth]);
    rests = [0, ...[...track.querySelectorAll('.p')].map(at), len];
  };
  // where a text stands at rest: with the whole window before it; the first course and the people start the screen themselves
  function at(p) {
    const w = p.previousElementSibling, own = p.id === 'kurs' || p.id === 'ludzie' || p.id === 'dalej';
    const from = p.id === 'dalej' ? w.offsetLeft : own ? p.offsetLeft : w.offsetLeft;
    return Math.min(len, Math.max(0, from));
  }
  measure(); addEventListener('resize', measure); document.fonts.ready.then(measure);
  Oko.films(); Oko.arrive();
  const s = Oko.scroll(el => el.id === 'gora' ? 0 : at(el) / K);
  let was = -1;
  const step = () => {
    let x = Math.min(len, Math.max(0, s.y() * K)); const r = rests.find(v => Math.abs(v - x) < 1.5); if (r !== undefined) x = r;
    if (x !== was) { was = x; track.style.transform = `translate3d(${-x}px,0,0)`; const mid = x + innerWidth / 2; stops.forEach(([a, from, to]) => a.classList.toggle('on', mid >= from && mid < to)); }
    requestAnimationFrame(step);
  };
  step();
  // keyboard: what receives focus is brought into view
  track.addEventListener('focusin', e => {
    const r = e.target.getBoundingClientRect(); if (r.left >= 24 && r.right <= innerWidth - 24) return;
    s.go(Math.min(len, Math.max(0, s.y() * K + r.left - innerWidth / 2)) / K);
  });
  // after a pause close to a good place, the walk drifts the last steps to it; the wheel always has the last word
  if (s.lenis) {
    let t = 0, own = false;
    s.lenis.on('scroll', () => { if (own) return; clearTimeout(t); t = setTimeout(() => {
      const x = s.y() * K, r = rests.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a), d = Math.abs(r - x);
      if (d < 3 || d > innerWidth * .34) return;
      own = true; s.lenis.scrollTo(r / K, { duration: 1.1, easing: u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, onComplete: () => { own = false; } });
    }, 260); });
    addEventListener('wheel', () => { own = false; }, { passive: true }); addEventListener('keydown', () => { own = false; });
  }
  document.querySelector('.view').addEventListener('scroll', e => { e.target.scrollLeft = 0; });
})();
