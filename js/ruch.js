// The opening: one fixed screen. First the man turns over in the water as the page is scrolled. Then three doubts, each with its own shot:
// one movement of the wheel, one doubt with its answer. The next movement counts only when the words have come, so none can be skipped;
// a doubt already read once holds nobody. Past the third doubt, and back up to it, the page is scrolled by hand as usual.
(() => {
  const $ = s => document.querySelector(s), root = document.documentElement, open = $('.open'), stage = $('.stage'), cam = $('.cam'), turn = $('#turn'), film = $('#film'), hold = $('#hold');
  const subs = [...document.querySelectorAll('.sub')], parts = [...document.querySelectorAll('.parts button')];
  const TURN = 1.05, STEP = .5;      // screens of scroll for the turn and for each doubt; the page's height is set in the css (.open)
  const START = .82, HOLD = 1.25;    // seconds of the turn: he comes in by himself from the first to the second and hangs there until the page is moved
  const SHOT = [[.4, 2.9], [3.7, 6.2], [7, 9.5]];   // the clean parts of the three shots, seconds (printed by warsztat/narzedzia/wideo.py scenes)
  const ASK = 360, ANSWER = 520, READ = 1800;   // ms: the doubt comes this long after the movement, the answer after the doubt; then both stand at least this long before the next movement counts
  const load = v => { if (!v.src) { v.preload = 'auto'; v.src = v.dataset.film; v.load(); } };
  const say = k => subs.forEach((s, i) => s.classList.toggle('on', i === k));
  const answer = k => subs.forEach((s, i) => s.classList.toggle('more1', i === k));
  const part = k => parts.forEach((b, i) => b.classList.toggle('on', i === k));
  const nav = $('.nav');
  new IntersectionObserver(es => nav.classList.toggle('solid', !es[0].isIntersecting), { rootMargin: '-72px 0px 0px 0px' }).observe(open);
  const H = () => stage.offsetHeight, place = k => k > 1 ? open.offsetHeight - H() : Math.round(H() * (TURN + STEP * (k + .5)));      // where the page stands for doubt k; the third stands at the very end, so the next scroll moves the page at once
  const shotAt = y => { const f = (y / H() - TURN) / STEP; return f < 0 ? -1 : Math.min(2, Math.floor(f)); };

  Oko.films(); Oko.arrive();
  const go = Oko.scroll(el => el.id === 'gora' ? 0 : el.getBoundingClientRect().top + scrollY), lenis = go.lenis;
  let goal = null, step = k => go.go(place(k));      // goal: the doubt a movement is leading to (null: the scroll alone decides)

  if (Oko.still || !lenis) {
    // no movement: still pictures, the scroll changes the words
    root.classList.add('still');
    const look = () => { const k = shotAt(scrollY), two = scrollY > H() * (TURN - .3); root.classList.toggle('two', two); root.classList.toggle('off', two); say(two ? Math.max(0, k) : -1); answer(two ? Math.max(0, k) : -1); part(two ? Math.max(0, k) : -1); };
    addEventListener('scroll', look, { passive: true }); look();
  } else {
    // ---------- the wheel: free during the turn and below the opening, by whole doubts in between
    let busy = 0, from = 0, wheelAt = 0, quiet = true, run = 0, asked = 0, doubt = false, stay = 0, read = [];
    const glide = (y, ms) => { const id = ++run; lenis.scrollTo(y, { duration: ms / 1000, easing: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, force: true, lock: true, onComplete: () => { if (id === run) goal = null; } }); };
    step = k => {
      k = Math.min(2, k); const now = performance.now(), y = k < 0 ? 0 : place(k), ms = Math.min(1700, 850 + Math.abs(y - scrollY) / H() * 600);
      goal = k < 0 ? null : k; asked = 0; doubt = goal !== null; from = now; busy = now + (k < 0 ? ms : read[k] ? 700 : 4500); glide(y, ms);      // for a new doubt the end is set when its answer has come
    };
    const end = () => open.offsetHeight - H();       // the last place where the opening fills the screen
    const goal2 = () => goal !== null ? goal : shotAt(lenis.scroll);
    // returns true when the movement was taken care of here
    const move = (d, hard) => {
      const now = performance.now(), fresh = now - wheelAt > 170; wheelAt = now; if (fresh) quiet = true;
      const y = lenis.scroll, S = H(), first = TURN * S;
      // a doubt is coming or being read; a new movement towards the end of the reading is remembered and done when it is over
      if (now < busy) { if (fresh && doubt && now > from + 500 && !(d > 0 && goal2() > 1)) asked = d; quiet = false; return true; }
      // below the third doubt the page is free; on the way up it comes to rest where the opening fills the screen, and the next movement goes on from there
      if (y >= end() - 2 && d > 0 && read[2]) return !quiet && now - busy < 250;
      if (y > end() + 2) { if (d < 0 && lenis.targetScroll + d < end()) { quiet = false; stay = now + 600; if (lenis.targetScroll > end() + 1) lenis.scrollTo(end(), { lerp: .11, force: true }); return true; } return false; }
      if (!quiet && (now < stay || now - busy < 400)) return true;                                        // the tail of the same movement
      if (y < first - 2) { if (d > 0 && (hard || lenis.targetScroll + d > first * .97)) { step(0); return true; } return false; }   // the turn: free, its end leads to the first doubt
      if (!quiet && now - busy < 900) return true;                                        // still the same movement (or its tail on a touchpad)
      const k = shotAt(y); quiet = false; step(d > 0 ? k + 1 : k - 1); return true;
    };
    addEventListener('wheel', e => { if (e.ctrlKey || !e.deltaY) return; if (move(e.deltaY * (e.deltaMode === 1 ? 33 : 1))) { e.preventDefault(); e.stopImmediatePropagation(); } }, { passive: false, capture: true });
    addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) { run++; goal = null; busy = asked = 0; quiet = true; } }, true);      // a link leads away at once
    addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,button,a')) return;
      const d = { PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowDown: 1, PageUp: -1, ArrowUp: -1 }[e.key], y = lenis.scroll; if (!d || y < TURN * H() - 2 && !(d > 0 && y > TURN * H() * .3) || y > end() + 2 || d > 0 && y >= end() - 2 && read[2]) return;
      e.preventDefault(); if (performance.now() > busy) { quiet = true; move(d, true); }
    });

    // ---------- the pictures
    load(turn);
    turn.addEventListener('canplaythrough', () => load(film), { once: true });
    turn.addEventListener('loadedmetadata', () => { turn.currentTime = START; turn.play().catch(() => {}); }, { once: true });
    // `whole`: only a picture that is already here; otherwise the last one that is
    const seek = (v, t, was, whole) => { const b = v.buffered; if (!b.length || v.seeking) return was; const e = b.end(b.length - 1) - .05; if (whole && t > e) return was; t = Math.max(0, Math.min(t, e, v.duration - .04)); if (Math.abs(t - was) < .008) return was; v.currentTime = t; return t; };
    let intro = true, cur = 0, set = -1, born = 0, last = performance.now(), scene = 1, due = 0;
    let shot = 0, pos = 0, put = -1, since = 0, on = -1, lit = 0;
    const hush = now => { on = -1; say(-1); answer(-1); since = now; };
    // a cut to another shot: the old picture stays on top and melts away while the film jumps to the water just before the new one
    const ink = hold.getContext('2d'); let melt = null;
    const cut = to => {
      if (film.readyState > 1) { ink.drawImage(film, 0, 0, hold.width, hold.height); if (melt) melt.cancel(); melt = hold.animate([{ opacity: 1 }, { opacity: 1, offset: .18 }, { opacity: 0 }], { duration: 850, easing: 'ease-in-out' }); }
      pos = to; put = -1;
    };
    const enter = (two, k, now) => {
      scene = two ? 2 : 1; root.classList.toggle('two', two); hush(now); part(two ? k : -1);
      if (two) { load(film); shot = k; pos = k ? SHOT[k][0] - .2 : 0; put = -1; due = now + 380; since = now + 260; if (film.readyState) film.currentTime = pos; }   // it waits on empty water until he is gone
    };
    const frame = now => {
      requestAnimationFrame(frame);
      if (asked && now >= busy) { const d = asked, k = goal2() + (d > 0 ? 1 : -1); asked = 0; if (k < 3) step(k); }
      const dt = Math.min(.1, (now - last) / 1000), S = H(), y = scrollY; last = now;
      if (y > open.offsetHeight) return;              // past the opening: nothing here moves
      const p = Math.min(1, Math.max(0, y / (TURN * S))), k = goal !== null ? goal : Math.max(0, shotAt(y));
      if (p >= 1 && scene === 1) enter(true, k, now); else if (p < .95 && scene === 2) enter(false, 0, now);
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
        if (k !== shot) { shot = k; hush(now); part(k); cut(SHOT[k][0] - .2); }
        // the shot moves on by itself, slower and slower, and never stops quite dead
        const [A, B] = SHOT[k], idle = (now - since) / 1000, sway = Math.sin(idle / 1.5) * .15;
        const want = A + (B - A) * .82 * (1 - Math.exp(-idle / 2.6)) + sway; pos += Math.max(-1.5 * dt, Math.min(1.5 * dt, (want - pos) * (1 - Math.exp(-dt / .12))));
        put = seek(film, pos, put, true);
        // the words come by the clock of the movement, so they come always
        if (on < 0 && now - since > ASK) { on = k; lit = now; say(k); }
        if (on === k && lit && now - lit > ANSWER) { lit = 0; answer(k); if (!read[k] && (goal === k || busy > now)) busy = now + READ; else busy = Math.min(busy, now + 150); read[k] = true; }
      }
    };
    requestAnimationFrame(frame);
  }
  parts.forEach((b, k) => b.addEventListener('click', () => step(k)));
  window.__oko = { go, turn, film, S: H, place };
})();
