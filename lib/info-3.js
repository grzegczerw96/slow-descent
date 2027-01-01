// What someone looking for their first course needs, written once, and the ways the film versions lay it out.
// Every fact has one place: the first day at the top, signing up (course, date, contact) at the end and nowhere else.
// All names, dates, prices and the phone are placeholders of the prototype.
(() => {
  const COURSES = [
    { name: 'Pierwszy oddech', sub: '1 dzień, basen', price: '390 zł', dates: [['sob. 16 stycznia', '2 wolne miejsca'], ['sob. 30 stycznia', '4 wolne miejsca'], ['sob. 13 lutego', '4 wolne miejsca']] },
    { name: 'Poziom 1', sub: '4 dni, do 20 metrów', price: '1 450 zł', dates: [['8–16 maja', 'Gozo, Malta · wyjazd od 5 400 zł'], ['11–14 września', 'Jezioro Hańcza']] },
    { name: 'Poziom 2', sub: '6 dni, 30–40 metrów', price: '3 200 zł', dates: [['14–23 lutego', 'Dahab, Egipt · wyjazd od 6 900 zł'], ['8–16 maja', 'Gozo, Malta · wyjazd od 5 400 zł']] },
  ];
  const DAY = [
    ['9:00', 'Rozmowa', 'Poznajemy się. Mówimy o oddechu, uszach i o tym, czego się obawiasz.'],
    ['10:00', 'Oddech na sucho', 'Mata, koc i spokojne oddychanie. Tu dzieje się najwięcej.'],
    ['11:00', 'W wodzie', 'Maska, rurka i pierwsze wstrzymania oddechu przy brzegu basenu.'],
    ['12:30', 'Pod wodą', 'Krótkie, spokojne odcinki. Partner cały czas obok.'],
    ['13:30', 'Co dalej', 'Ciepła herbata i szczera rozmowa, czy to dla Ciebie.'],
  ];
  const TEAM = [
    ['maja', 'Maja Lis', 'Prowadzi pierwszy dzień', 'Uczy spokoju w wodzie. Najchętniej pracuje z osobami, które się boją.'],
    ['tomasz', 'Tomasz Bąk', 'Poziom 1 i 2', 'Prowadzi zajęcia na głębokiej wodzie i zimowe wyjazdy do Dahabu.'],
    ['jan', 'Jan Wrona', 'Oddech i rozluźnienie', 'Uczy, jak odpuścić napięcie, zanim w ogóle wejdziesz do wody.'],
  ];
  const NEXT = [
    ['Poziom 1', 'do 20 metrów', 'Basen i jezioro. Uczysz się wyrównywać ciśnienie, pracować z liną i zabezpieczać partnera. Kończysz z certyfikatem.'],
    ['Poziom 2', '30–40 metrów', 'Ciepłe morze, sześć dni. Dla osób po poziomie 1, które chcą zejść głębiej i spokojniej.'],
  ];
  const FAQ = [
    ['Nie wstrzymam oddechu dłużej niż 30 sekund.', 'Tak zaczyna większość osób. Długość wstrzymania nie jest warunkiem udziału, tylko tym, czego się uczysz.'],
    ['Czy muszę dobrze pływać?', 'Nie sportowo. Styl i czas nie mają znaczenia, liczy się to, że w wodzie czujesz się swobodnie.'],
    ['Boję się wody albo głębokości.', 'Napisz nam o tym. Nie ma głębokości, którą trzeba osiągnąć, a tempo ustalasz z instruktorem.'],
    ['Co z uszami?', 'To najczęstsza trudność na początku. Wyrównywania ciśnienia uczymy najpierw na lądzie. Jeśli masz problemy z uszami lub zatokami, powiedz nam wcześniej.'],
    ['Mam astmę, problemy z sercem lub ciśnieniem.', 'Przed kursem wypełniasz ankietę zdrowotną. Jeśli któryś punkt Cię dotyczy, potrzebna jest zgoda lekarza.'],
    ['Od ilu lat można się zapisać?', 'Od 15 lat. Osoby niepełnoletnie potrzebują zgody opiekuna.'],
    ['Co zabrać?', 'Strój, ręcznik, klapki i ciepłą bluzę. Maskę, płetwy i balast pożyczamy.'],
  ];
  const SAFE = 'Bez wyszkolenia nie. Główne ryzyko to utrata przytomności pod wodą, dlatego ratowania partnera uczysz się już pierwszego dnia.';
  const RULES = [
    ['Nigdy sam', 'Każde zejście ma partnera, który patrzy tylko na Ciebie. Także na basenie.'],
    ['Oddech przed głębią', 'Najpierw spokój na sucho, potem basen, dopiero na końcu głębokość.'],
    ['Lina i boja', 'Na wodach otwartych zawsze trenujemy przy linie. Nikt nie zgubi kierunku.'],
  ];
  const PHONE = '<a class="link" href="tel:+48500000000">+48 500 000 000</a>';

  const facts = () => '<dl class="facts"><dt>Kurs</dt><dd>Pierwszy oddech</dd><dt>Czas</dt><dd>1 dzień, około 5 godzin</dd><dt>Gdzie</dt><dd>Basen w Gdyni</dd><dt>Wymagania</dt><dd>Przepłyniesz 100 m bez zatrzymania</dd><dt>Grupa</dt><dd>Najwyżej 4 osoby na instruktora</dd><dt>Cena</dt><dd class="num">390 zł</dd></dl>';
  const acts = (z, q) => `<div class="acts" data-rv><a class="btn" href="#zapis" data-go="${z}">Zapisz się</a><a class="link" href="#pytania" data-go="${q}">Czy dam radę?</a></div>`;
  const day = () => `<ol class="day">${DAY.map(d => `<li><span class="num">${d[0]}</span><h3>${d[1]}</h3><p>${d[2]}</p></li>`).join('')}</ol>`;
  const team = base => `<div class="team">${TEAM.map(t => `<figure><div class="pic"><img src="${base}portret-${t[0]}.jpg" alt="${t[1]} pod wodą" loading="lazy" width="720" height="900"></div><figcaption><h3>${t[1]}</h3><span>${t[2]}</span><p>${t[3]}</p></figcaption></figure>`).join('')}</div>`;
  const next = () => `<div class="next">${NEXT.map(n => `<article><h3>${n[0]}</h3><span class="num">${n[1]}</span><p>${n[2]}</p></article>`).join('')}</div>`;
  const faq = () => FAQ.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${f[0]}<i>+</i></summary><p>${f[1]}</p></details>`).join('');
  const rules = () => `<div class="r3">${RULES.map(r => `<div><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('')}</div>`;
  // the one place to sign up: the course, then its dates, then the contact
  const form = () => `<form class="sign">
    <fieldset class="pick c"><legend>Kurs</legend>${COURSES.map((c, i) => `<label><input type="radio" name="kurs" value="${i}"${i ? '' : ' checked'}><span><b>${c.name}</b><small>${c.sub}</small><em class="num">${c.price}</em></span></label>`).join('')}</fieldset>
    ${COURSES.map((c, i) => `<fieldset class="pick d" data-c="" data-k="${i}"${i ? ' hidden' : ''}><legend>Termin 2027</legend>${c.dates.map((d, j) => `<label><input type="radio" name="termin${i}" value="${d[0]}"><span><b>${d[0]}</b><small>${d[1]}</small></span></label>`).join('')}<label><input type="radio" name="termin${i}" value="" checked><span><b>Jeszcze nie wiem</b><small>Dobierzemy go razem</small></span></label></fieldset>`).join('')}
    <div class="who2"><label>Imię<input name="imie" autocomplete="given-name" required></label><label>E-mail lub telefon<input name="kontakt" autocomplete="email" required></label></div>
    <div class="end2"><button class="btn" type="submit">Wyślij</button><p>Odpowiadamy w ciągu doby. Wolisz zadzwonić? ${PHONE}</p></div></form>`;
  const foot = '<footer class="foot meta"><span>Slow Descent, Gdynia, Bulwar Nadmorski</span><a href="#">Regulamin</a><a href="#">Instagram</a><a href="#" data-go="0">Do góry</a></footer>';
  const wire = el => {
    const sets = [...el.querySelectorAll('.pick.d')];
    sets.forEach(s => s.removeAttribute('data-c'));
    el.querySelectorAll('input[name=kurs]').forEach(r => r.addEventListener('change', () => sets.forEach(s => { s.hidden = s.dataset.k !== r.value; })));
    const ds = [...el.querySelectorAll('details')];
    ds.forEach(d => d.addEventListener('toggle', () => { if (d.open) ds.forEach(x => { if (x !== d) x.open = false; }); }));
  };

  // films I-IV: wide sections
  window.Info = {
    render(el) {
      el.classList.add('i3');
      el.innerHTML = `
      <section id="start"><div class="first"><div><h2 data-rv="lines">Pierwszy raz?<br>Zacznij od jednego dnia na&nbsp;basenie.</h2><p class="lead2" data-rv>Bez doświadczenia, bez sprzętu i bez presji na wynik. Po tym dniu wiesz, czy to dla Ciebie.</p>${acts('#zapis', '#pytania')}</div><div data-rv>${facts()}</div></div></section>
      <section id="dzien"><h2 data-rv="lines">Jak wygląda ten dzień</h2><div data-rv>${day()}</div></section>
      <section id="kto"><div class="side"><div><h2 data-rv="lines">Kto będzie obok</h2><p class="lead2" data-rv>Trzy osoby, które uczą u nas na co dzień.</p></div><div data-rv>${team(el.dataset.base)}</div></div></section>
      <section id="dalej"><div class="side"><h2 data-rv="lines">A potem, jeśli zechcesz, głębiej</h2><div data-rv>${next()}</div></div></section>
      <section id="pytania"><div class="side"><h2 data-rv="lines">Czy dam radę?</h2><div data-rv>${faq()}</div></div></section>
      <section id="zasady"><div class="side"><div><h2 data-rv="lines">Czy to bezpieczne?</h2><p class="lead2" data-rv>${SAFE}</p></div><div data-rv>${rules()}</div></div></section>
      <section id="zapis"><div class="side"><div><h2 data-rv="lines">Zapisz się</h2><p class="lead2" data-rv>Wybierz kurs, a termin wtedy, gdy będzie Ci wygodnie.</p></div><div data-rv>${form()}</div></div></section>
      <div class="band" aria-hidden="true"><video muted playsinline loop preload="none"></video></div>${foot}`;
      wire(el);
      const v = el.querySelector('.band video');
      new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { v.src = el.dataset.base + 'col-surface.mp4'; v.play().catch(() => {}); o.disconnect(); } }, { rootMargin: '30% 0px' }).observe(v);
    },
  };

  window.Info2 = {
    // V. one question, one frame. goto(i) is where scene i stands on the page
    scenes(el, goto, base) {
      const S = [
        ['Pierwszy raz?', 'Zacznij od jednego dnia na basenie. Bez doświadczenia i bez presji na wynik.', facts() + acts(goto(5), goto(3))],
        ['Jak wygląda ten dzień?', '', day()],
        ['Kto będzie obok?', '', team(base)],
        ['Czy dam radę?', '', `<div>${faq()}</div>`],
        ['Czy to bezpieczne?', SAFE, rules()],
        ['Zapisz się', '', form()],
      ];
      el.classList.add('i3');
      el.innerHTML = S.map((s, i) => `<section class="scene" id="sc${i}"><h2>${s[0]}</h2>${s[1] ? `<p class="sub">${s[1]}</p>` : ''}<div class="body">${s[2]}</div></section>`).join('');
      wire(el);
      return [...el.querySelectorAll('.scene')];
    },
    // VI. a screen above, reading below; returns the sections' names for the strip under the screen
    room(el, base) {
      el.classList.add('i3');
      el.innerHTML = `
      <section id="start"><div class="cols"><div><p class="sub" data-rv>Jeden dzień, bez doświadczenia, bez sprzętu i bez presji na wynik. Po nim wiesz, czy to dla Ciebie.</p>${acts('#zapis', '#pytania')}</div><div data-rv>${facts()}</div></div></section>
      <section id="dzien"><div data-rv>${day()}</div></section>
      <section id="kto"><div data-rv>${team(base)}</div></section>
      <section id="dalej"><div data-rv>${next()}</div></section>
      <section id="pytania"><div data-rv>${faq()}</div></section>
      <section id="zasady"><p class="sub" data-rv style="margin-bottom:28px">${SAFE}</p><div data-rv>${rules()}</div></section>
      <section id="zapis"><div data-rv>${form()}</div></section>${foot}`;
      wire(el);
      return [['start', 'Pierwszy raz? Zacznij od basenu.'], ['dzien', 'Jak wygląda ten dzień'], ['kto', 'Kto będzie obok'], ['dalej', 'A potem, jeśli zechcesz, głębiej'], ['pytania', 'Czy dam radę?'], ['zasady', 'Czy to bezpieczne?'], ['zapis', 'Zapisz się']];
    },
    // VII. end credits: one axis; what on the left, who or how much on the right; questions as dialogue in a script
    credits(el, base) {
      const row = (a, b, c = '') => `<div class="cr ${c}" data-rv><span>${a}</span><span>${b}</span></div>`;
      el.classList.add('i3');
      el.innerHTML = `
      <section id="start"><h2 data-rv="lines">Pierwszy raz?</h2><p class="note" data-rv>Zacznij od jednego dnia na basenie.</p><div class="roll">
        ${row('Kurs', 'Pierwszy oddech')}${row('Czas', '1 dzień, około 5 godzin')}${row('Gdzie', 'Basen w Gdyni')}${row('Wymagania', 'Przepłyniesz 100 m bez zatrzymania')}${row('Grupa', 'Najwyżej 4 osoby na instruktora')}${row('Cena', '<b class="num" style="font-weight:inherit">390 zł</b>')}</div>
        <p class="note" data-rv style="margin-top:30px"><a class="btn" href="#zapis" data-go="#zapis">Zapisz się</a></p></section>
      <section id="dzien"><h2 data-rv="lines">Jak wygląda ten dzień</h2><div class="roll">${DAY.map(d => row(`<b class="num" style="font-weight:inherit">${d[0]}</b>`, `${d[1]}<small>${d[2]}</small>`, 'big')).join('')}</div></section>
      <section id="kto"><h2 data-rv="lines">Kto będzie obok</h2><div data-rv>${team(base)}</div></section>
      <section id="dalej"><h2 data-rv="lines">A potem, jeśli zechcesz, głębiej</h2><div class="roll">${NEXT.map(n => row(n[1], `${n[0]}<small>${n[2]}</small>`, 'big')).join('')}</div></section>
      <section id="pytania"><h2 data-rv="lines">Czy dam radę?</h2><div class="roll">${FAQ.map(f => `<div class="sp" data-rv><h3>${f[0]}</h3><p>${f[1]}</p></div>`).join('')}</div></section>
      <section id="zasady"><h2 data-rv="lines">Czy to bezpieczne?</h2><p class="note" data-rv>${SAFE}</p><div class="roll">${RULES.map(r => row(r[0], r[1])).join('')}</div></section>
      <section id="zapis"><h2 data-rv="lines">Zapisz się</h2><div data-rv>${form()}</div></section>
      <div class="finale"><b data-rv>Slow Descent</b><span data-rv>Szkoła freedivingu, Gdynia</span></div>${foot}`;
      wire(el);
    },
  };
})();
