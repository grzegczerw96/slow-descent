// OKO 2b: one fixed screen led by the scroll. First the man turns over in the water, then three shots stand for three doubts.
// Inside a shot the scroll moves the picture; the joins between shots (a dissolve through empty water) are passed by themselves
// when the scroll reaches the next doubt, so nobody can stop half way through one. Words come only in the clean part of a shot.
(() => {
  const $ = s => document.querySelector(s), root = document.documentElement, open = $('.open'), stage = $('.stage'), cam = $('.cam'), turn = $('#turn'), film = $('#film');
  const subs = [...document.querySelectorAll('.sub')], parts = [...document.querySelectorAll('.parts button')];
  const TURN = 1.05, STEP = .6;      // screens of scroll for the turn and for each doubt; the page's height is set in the css (.open)
  const START = .82, HOLD = 1.25;    // seconds of the turn: he comes in by himself from the first to the second and hangs there until the page is moved
  const SHOT = [[.4, 2.9], [3.7, 6.2], [7, 9.5]];   // the clean parts of the three shots, seconds (printed by tools/oko2b_media.py scenes)
  const load = v => { if (!v.src) { v.preload = 'auto'; v.src = v.dataset.film; v.load(); } };
  const say = k => subs.forEach((s, i) => s.classList.toggle('on', i === k));
  const part = k => parts.forEach((b, i) => b.classList.toggle('on', i === k));
  const nav = $('.nav');
  new IntersectionObserver(es => nav.classList.toggle('solid', !es[0].isIntersecting), { rootMargin: '-72px 0px 0px 0px' }).observe(open);

  let look;
  if (Oko.still) {
    // no movement: two still pictures, the scroll changes the words
    root.classList.add('still');
    look = () => { const f = scrollY / stage.offsetHeight - TURN, two = f > -.3, k = two ? Math.min(2, Math.max(0, Math.floor(f / STEP))) : -1; root.classList.toggle('two', two); root.classList.toggle('off', two); say(k); part(k); subs.forEach((s, i) => s.classList.toggle('more1', i === k)); };
    addEventListener('scroll', look, { passive: true }); look();
  } else {
    load(turn);
    turn.addEventListener('canplaythrough', () => load(film), { once: true });
    turn.addEventListener('loadedmetadata', () => { turn.currentTime = START; turn.play().catch(() => {}); }, { once: true });
    // the last picture that is already here
    const seek = (v, t, was) => { const b = v.buffered; if (!b.length || v.seeking) return was; t = Math.max(0, Math.min(t, b.end(b.length - 1) - .05, v.duration - .04)); if (Math.abs(t - was) < .008) return was; v.currentTime = t; return t; };
    let intro = true, cur = 0, set = -1, born = 0, last = performance.now(), scene = 1, due = 0;
    let shot = 0, pos = 0, put = -1, since = 0, on = -1, lit = 0;

    const enter = (two, k) => {
      scene = two ? 2 : 1; root.classList.toggle('two', two); on = -1; say(-1); part(two ? k : -1);
      if (two) { load(film); shot = k; pos = k ? SHOT[k][0] : 0; put = -1; if (film.readyState) film.currentTime = pos; due = performance.now() + 550; since = due; }   // it waits on empty water until he is gone
    };
    const frame = now => {
      requestAnimationFrame(frame);
      const dt = Math.min(.1, (now - last) / 1000), S = stage.offsetHeight, y = scrollY; last = now;
      if (y > open.offsetHeight) return;              // past the opening: nothing here moves
      const p = Math.min(1, Math.max(0, y / (TURN * S))), f = (y / S - TURN) / STEP;
      let k = Math.min(2, Math.max(0, Math.floor(f))); if (Math.abs(f - Math.round(f)) < .04 && scene === 2 && Math.abs(k - shot) === 1) k = shot;      // no trembling on the border
      if (p >= 1 && scene === 1) enter(true, k); else if (p < .95 && scene === 2) enter(false);
      root.classList.toggle('off', p > .3);          // the name leaves while he turns, long before the next words

      if (scene === 1 || now < due + 600) {
        cam.style.transform = `translate3d(0,${(Math.sin(now / 2600) * .35).toFixed(3)}%,0) scale(${(1.025 + p * .05).toFixed(4)})`;
        if (turn.readyState > 0) {
          if (intro) {
            // he comes in by himself and slows down into the hang
            cur = turn.currentTime; const left = HOLD - cur;
            if (left < .03 || p > .004) { intro = false; turn.pause(); born = now; } else turn.playbackRate = Math.min(1, Math.max(.12, left / .8));
          }
          if (!intro) {
            // hanging in the water is never quite still: a slow sway around the place the scroll asks for
            const sway = Math.sin((now - born) / 1500) * .18 * Math.max(0, 1 - p * 4), want = HOLD + p * (turn.duration - .04 - HOLD) + sway;
            cur += (want - cur) * (1 - Math.exp(-dt / .09)); set = seek(turn, cur, set);
          }
        }
      }
      if (scene === 2 && now > due) {
        if (k !== shot) { shot = k; since = now; part(k); }
        const A = SHOT[k][0], L = SHOT[k][1] - A, q = Math.min(1, Math.max(0, f - k));
        // the scroll leads through most of the shot; the rest is a slow drift of its own, so the water never stops dead
        const idle = (now - since) / 1000, want = A + q * L * .66 + L * .2 * (1 - Math.exp(-idle / 5)) + Math.sin(idle / 1.5) * .16;
        const d = (want - pos) * (1 - Math.exp(-dt / .12)), top = 2.1 * dt; pos += Math.max(-top, Math.min(top, d));
        put = seek(film, pos, put);
        // words: only when the picture (or the time it should have taken) has reached the clean part of this shot
        const here = pos > A - .12 && pos < SHOT[k][1] + .12 ? k : -1;
        if (here !== on) { on = here; lit = now; say(on); }
        subs.forEach((s, i) => s.classList.toggle('more1', i === on && (now - lit > 1100 || q > .45 && now - lit > 500)));
      }
    };
    requestAnimationFrame(frame);
  }
  Oko.films(); Oko.arrive();
  const go = Oko.scroll(el => el.id === 'gora' ? 0 : el.getBoundingClientRect().top + scrollY);
  parts.forEach((b, k) => b.addEventListener('click', () => go.go(Math.round(stage.offsetHeight * (TURN + STEP * (k + .3))))));
  window.__oko = { go, turn, film, S: () => stage.offsetHeight };
})();
