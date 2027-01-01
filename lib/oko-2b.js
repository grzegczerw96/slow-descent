// OKO 2b: one fixed screen with two scenes. Scene 1 follows the scroll: the man turns over in the water. Scene 2 follows the film's own
// clock: three doubts, one per shot. The change of scene is a dissolve through empty water; it starts at a place of the scroll but
// runs by itself, so nobody can stop half way through it.
(() => {
  const $ = s => document.querySelector(s), root = document.documentElement, open = $('.open'), stage = $('.stage'), cam = $('.cam'), turn = $('#turn'), film = $('#film');
  const subs = [...document.querySelectorAll('.sub')], parts = [...document.querySelectorAll('.parts button')], pause = $('.pause');
  const TURN = 1.05;                 // screens of scroll for the whole turn; the page's height is set in the css (.open)
  const START = .82, HOLD = 1.25;    // seconds: he comes in by himself from the first to the second and hangs there until the page is moved
  const SHOT = [[0, 6.71], [6.71, 14.21], [14.21, 20.54]];  // the three shots of the film, seconds
  const load = v => { if (!v.src) { v.preload = 'auto'; v.src = v.dataset.film; v.load(); } };
  const say = k => { subs.forEach((s, i) => s.classList.toggle('on', i === k)); };
  const part = k => parts.forEach((b, i) => b.classList.toggle('on', i === k));
  const nav = $('.nav');
  new IntersectionObserver(es => nav.classList.toggle('solid', !es[0].isIntersecting), { rootMargin: '-72px 0px 0px 0px' }).observe(open);

  if (Oko.still) {
    // no movement: two still pictures, the second takes the first one's place; a part shows its question and answer
    root.classList.add('still'); pause.style.visibility = 'hidden';
    const look = () => { const two = scrollY > stage.offsetHeight * .4, was = root.classList.contains('two'); if (two === was && was) return; root.classList.toggle('two', two); root.classList.toggle('off', two); if (two) { say(0); part(0); subs[0].classList.add('more1'); } else say(-1); };
    addEventListener('scroll', look, { passive: true }); look();
    parts.forEach((b, k) => b.addEventListener('click', () => { say(k); subs[k].classList.add('more1'); part(k); }));
  } else {
    load(turn);
    turn.addEventListener('canplaythrough', () => load(film), { once: true });
    turn.addEventListener('loadedmetadata', () => { turn.currentTime = START; turn.play().catch(() => {}); }, { once: true });
    let intro = true, cur = 0, set = -1, born = 0, last = performance.now(), scene = 1, clock = 0, held = false, at = -1, due = 0;

    const enter = two => {
      scene = two ? 2 : 1; root.classList.toggle('two', two); at = -1; say(-1); part(-1);
      if (two) { load(film); clock = 0; film.joined = false; film.pause(); if (film.readyState) film.currentTime = 0; due = performance.now() + 650; }   // the film waits on empty water until he is gone
      else film.pause();
    };
    const frame = now => {
      const dt = Math.min(.1, (now - last) / 1000), S = stage.offsetHeight, p = Math.min(1, Math.max(0, scrollY / (TURN * S))); last = now;
      const seen = scrollY < open.offsetHeight;
      if (p >= 1 && scene === 1) enter(true); else if (p < .95 && scene === 2) enter(false);
      root.classList.toggle('off', p > .3);          // the name leaves while he turns, long before the next words

      if (scene === 1 || now < due + 600) {
        cam.style.transform = `translate3d(0,${(Math.sin(now / 2600) * .35).toFixed(3)}%,0) scale(${(1.025 + p * .05).toFixed(4)})`;
        if (turn.readyState > 0) {
          const end = turn.duration - .04;
          if (intro) {
            // he comes in by himself and slows down into the hang
            cur = turn.currentTime; const left = HOLD - cur;
            if (left < .03 || p > .004) { intro = false; turn.pause(); born = now; } else turn.playbackRate = Math.min(1, Math.max(.12, left / .8));
          }
          if (!intro) {
            // hanging in the water is never quite still: a slow sway around the place the scroll asks for
            const sway = Math.sin((now - born) / 1500) * .18 * Math.max(0, 1 - p * 4), want = HOLD + p * (end - HOLD) + sway;
            cur += (want - cur) * (1 - Math.exp(-dt / .09));
            const b = turn.buffered, got = b.length ? b.end(b.length - 1) - .05 : 0, t = Math.min(cur, got, end);
            if (!turn.seeking && Math.abs(t - set) > .008) { set = t; turn.currentTime = t; }
          }
        }
      }
      if (scene === 2 && now > due) {
        // the film is the clock; while it is still loading the clock goes on alone and the film joins it
        if (film.readyState > 2 && !film.seeking) { if (Math.abs(film.currentTime - clock) > .6 && film.joined !== true) film.currentTime = clock; film.joined = true; clock = film.currentTime; }
        else if (!held && !film.joined) clock = (clock + dt) % SHOT[2][1];
        const k = SHOT.findIndex(s => clock >= s[0] && clock < s[1]), u = k < 0 ? 0 : clock - SHOT[k][0], L = k < 0 ? 0 : SHOT[k][1] - SHOT[k][0];
        const on = k >= 0 && u > .95 && u < L - .55 ? k : -1;
        if (on !== at) { at = on; say(on); }
        subs.forEach((s, i) => s.classList.toggle('more1', i === on && u > 2.15));
        part(k);
        if (!seen && !film.paused) film.pause(); else if (seen && !held && film.paused && film.readyState > 2) film.play().catch(() => {});
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    const play = on => { held = !on; on ? film.play().catch(() => {}) : film.pause(); pause.textContent = on ? 'Zatrzymaj film' : 'Odtwórz film'; };
    pause.addEventListener('click', () => play(held));
    parts.forEach((b, k) => b.addEventListener('click', () => { clock = SHOT[k][0] + .9; if (film.readyState) film.currentTime = clock; play(true); }));
  }
  Oko.films(); Oko.arrive();
  const go = Oko.scroll(el => el.id === 'gora' ? 0 : el.getBoundingClientRect().top + scrollY);
  window.__oko = { go, turn, film, S: () => stage.offsetHeight };
})();
