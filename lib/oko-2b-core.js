// oko-2b's own copy of oko-core.js (that one serves oko-1, oko-2, oko-3): what the school says (written once), the one sign-up form, films that play only when seen,
// soft scrolling. Each page lays it out its own way. All names, dates, prices and contacts are placeholders of a fictional school.
window.Oko = (() => {
  const FACTS = [
    ['Czas', 'Około 4 godzin, w sobotę rano'],
    ['Gdzie', 'Basen w Gdyni'],
    ['Wymagania', 'Przepłyniesz 100 m dowolnym stylem'],
    ['Grupa', 'Najwyżej 4 osoby na instruktora'],
    ['W cenie', 'Basen, maska, płetwy i ubezpieczenie'],
    ['Cena', '390 zł'],
  ];
  const DAY = [
    ['9:00', 'Rozmowa', 'Poznajemy się, pytasz o wszystko i wypełniasz ankietę zdrowotną.'],
    ['9:30', 'Oddech na macie', 'Uczysz się spokojnie oddychać i rozluźniać ciało. Jeszcze bez wody.'],
    ['10:30', 'Płytka woda', 'Pierwsze wstrzymania oddechu. Stoisz na dnie, instruktor jest obok.'],
    ['11:45', 'Pod powierzchnią', 'Zakładasz płetwy, przepływasz pierwsze metry i ćwiczysz pomoc partnerowi. O 13:00 kończymy.'],
  ];
  const ASK = [
    ['Co z uszami?', 'Wyrównywania ciśnienia uczymy najpierw na lądzie. Gdy tylko coś zaboli, wracasz na powierzchnię.'],
    ['Czy to bezpieczne?', 'Jak każdy sport w wodzie, freediving wiąże się z ryzykiem. Najpoważniejsze to utrata przytomności po zbyt długim wstrzymaniu oddechu, dlatego nigdy nie nurkujemy w pojedynkę, także po kursie.'],
    ['Mam astmę albo problemy z sercem.', 'Napisz o tym przy zapisie. W takiej sytuacji potrzebna jest zgoda lekarza.'],
    ['Ile trzeba mieć lat?', 'Co najmniej 15. Osoby niepełnoletnie potrzebują zgody opiekuna.'],
    ['Co zabrać?', 'Strój, ręcznik, klapki i ciepłą bluzę.'],
  ];
  const RULES = [
    ['W parze', 'Jedna osoba ćwiczy, druga jest tuż obok i patrzy tylko na nią.'],
    ['Najpierw oddech', 'Głębiej schodzisz dopiero po spokojnym treningu na basenie.'],
    ['Przy linie', 'Na otwartej wodzie schodzimy wzdłuż liny z boją.'],
  ];
  const TEAM = [
    ['Maja Lis', 'Prowadzi pierwsze dni na basenie. Zaczyna od rozmowy, nie od sprzętu.', document.body.dataset.base + 'oko-2b-maja.jpg'],
    ['Tomasz Bąk', 'Prowadzi kursy na jeziorze i morzu. Schodzi obok Ciebie, przy tej samej linie.', document.body.dataset.base + 'oko-2b-tomasz.jpg'],
  ];
  const NEXT = [
    ['Poziom 1', 'Do 20 metrów', '4 dni, basen i jezioro. Po pierwszym dniu albo od razu, jeśli dobrze czujesz się w wodzie.', '1 450 zł'],
    ['Poziom 2', 'Od 30 do 40 metrów', '6 dni nad morzem. Dla osób po poziomie 1.', '3 200 zł'],
  ];
  const TERMS = {
    'Pierwszy dzień': ['sob. 16.01', 'sob. 30.01', 'sob. 13.02'],
    'Poziom 1': ['13–16.05', '10–13.06'],
    'Poziom 2': ['7–12.09'],
  };

  const facts = () => `<dl class="facts">${FACTS.map(f => `<div${f[0] === 'Cena' ? ' class="price"' : ''}><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>`;
  const day = () => `<ol class="day">${DAY.map(d => `<li><time>${d[0]}</time><div><h3>${d[1]}</h3><p>${d[2]}</p></div></li>`).join('')}</ol>`;
  const ask = (from = 0, to = 9, open = 0) => `<div class="ask">${ASK.slice(from, to).map((a, i) => `<div class="qa${i === open ? ' shown' : ''}"><h3><button type="button" aria-expanded="${i === open}" aria-controls="odp-${i}">${a[0]}<i aria-hidden="true"></i></button></h3><div class="an" id="odp-${i}" role="region"${i === open ? '' : ' inert'}><div><p>${a[1]}</p></div></div></div>`).join('')}</div>`;
  const rules = () => `<div class="rules">${RULES.map(r => `<div><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('')}</div>`;
  const person = i => `<figure class="person"><img src="${TEAM[i][2]}" alt="${TEAM[i][0]}, portret" width="960" height="1200" loading="lazy"><figcaption><h3>${TEAM[i][0]}</h3><p>${TEAM[i][1]}</p></figcaption></figure>`;
  const level = i => `<article class="level"><h3>${NEXT[i][0]}<span>${NEXT[i][1]}</span></h3><p>${NEXT[i][2]}</p><b>${NEXT[i][3]}</b></article>`;
  const contact = () => `<p class="contact"><a href="tel:+48500000000">+48 500 000 000</a><br><a href="mailto:hej@slowdescent.pl">hej@slowdescent.pl</a></p>`;

  const chips = (name, list) => list.map((t, i) => `<label class="chip"><input type="radio" name="${name}" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('');
  const LATER = 'Wybiorę później';
  const form = () => `<form class="form" novalidate>
    <fieldset><legend>Kurs</legend><div class="chips">${chips('kurs', Object.keys(TERMS))}</div></fieldset>
    <fieldset class="terms"><legend>Termin w 2027 roku</legend><div class="chips">${chips('termin', [LATER, ...TERMS['Pierwszy dzień']])}</div></fieldset>
    <label class="field">Imię i nazwisko<input name="imie" autocomplete="name" required></label>
    <label class="field">E-mail<input name="mail" type="email" autocomplete="email" required></label>
    <label class="field wide">Chcesz nam coś powiedzieć? (opcjonalnie)<input name="uwagi"></label>
    <div class="send"><button class="btn" type="submit">Wyślij zgłoszenie</button><p class="note" role="status"></p></div></form>`;

  function wire(root = document) {
    root.querySelectorAll('.ask').forEach(box => {
      // one answer at a time: the old one closes while the new one opens, along one curve (see .qa in the css)
      const all = [...box.querySelectorAll('.qa')], set = (q, on) => { q.classList.toggle('shown', on); q.querySelector('button').setAttribute('aria-expanded', on); q.querySelector('.an').inert = !on; };
      all.forEach(q => q.querySelector('button').addEventListener('click', () => { const on = !q.classList.contains('shown'); all.forEach(x => set(x, x === q && on)); }));
    });
    root.querySelectorAll('form.form').forEach(f => {
      const terms = f.querySelector('.terms .chips'), note = f.querySelector('.note');
      f.querySelectorAll('[name=kurs]').forEach(r => r.addEventListener('change', () => { terms.innerHTML = chips('termin', [LATER, ...TERMS[r.value]]); }));
      f.addEventListener('submit', e => {
        e.preventDefault();
        const bad = [...f.querySelectorAll('[required]')].find(i => !i.value.trim() || !i.checkValidity());
        f.querySelectorAll('.field').forEach(l => l.classList.toggle('bad', l.contains(bad)));
        if (bad) { note.textContent = bad.name === 'mail' ? 'Podaj adres e-mail, na który mamy odpisać.' : 'Podaj imię i nazwisko.'; bad.focus({ preventScroll: true }); return; }
        note.textContent = 'Dziękujemy. To wersja próbna strony, więc zgłoszenie nie zostało wysłane.';
      });
    });
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // films: <video data-src poster>. Loaded in the order they stand on the page, each when the previous is ready or when it is near; played only in view.
  function films(root = document) {
    const vs = [...root.querySelectorAll('video[data-src]')];
    const load = v => { if (!v.src && !still) { v.src = v.dataset.src; v.load(); } };
    const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) load(e.target); }), { rootMargin: '60% 60%' });
    const seen = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target; v.inView = e.isIntersecting;
      if (still) return;
      if (e.isIntersecting && !v.held) { load(v); v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.01 });
    vs.forEach((v, i) => { v.muted = true; v.playsInline = true; if (v.dataset.from) v.addEventListener('loadedmetadata', () => { v.currentTime = +v.dataset.from; }, { once: true }); near.observe(v); seen.observe(v); v.addEventListener('canplaythrough', () => { const n = vs[i + 1]; if (n) load(n); }, { once: true }); });
  }

  // soft scrolling with the wheel; links lead with the same movement
  function scroll(where) {
    const l = still || !window.Lenis ? null : new Lenis({ lerp: 0.11, wheelMultiplier: 1, gestureOrientation: 'both' });
    const go = (y, now) => l ? l.scrollTo(y, { duration: 1.4, easing: t => 1 - Math.pow(1 - t, 3.2), immediate: !!now, force: true }) : scrollTo(0, y);
    if (l) { const f = t => { l.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); }
    addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const el = document.getElementById(a.getAttribute('href').slice(1)); e.preventDefault();
      go(el ? Math.round(where(el)) : 0);
    });
    return { lenis: l, go, y: () => l ? l.scroll : scrollY };
  }

  // quiet arrival of text as it comes into view
  function arrive(sel = '[data-in]') {
    const els = [...document.querySelectorAll(sel)];
    if (still) return els.forEach(e => e.classList.add('in'));
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { rootMargin: '0px -4% -8% 0px' });
    els.forEach(e => o.observe(e));
  }

  // fill every <div data-put="facts"> with its part
  const PARTS = { facts, day, rules, form, contact, ask, maja: () => person(0), tomasz: () => person(1), poziom1: () => level(0), poziom2: () => level(1) };
  document.querySelectorAll('[data-put]').forEach(e => { const [n, ...a] = e.dataset.put.split(' '); e.innerHTML = PARTS[n](...a.map(Number)); });
  // one-letter words never stay at the end of a line
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode; if (n.parentElement.closest('script,style')) continue; const t = n.data.replace(/(^|[\s\u00a0(])([aiouwzAIOUWZ]) (?=\S)/g, '$1$2\u00a0'); if (t !== n.data) n.data = t; }
  wire();
  return { films, scroll, arrive, still };
})();
