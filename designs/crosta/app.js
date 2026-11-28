(() => {
  const IMG = 'https://aidesigns20xx.web.app/designs/crosta/img/';
  const DURATION = 1200;

  const FLAVORS = [
    {
      name: 'Strawberry', title: 'Strawberry pie', pie: 'pie-strawberry', ink: '#fff3ea', paper: '#e0182d', word: '#ffe9de',
      flood: ['#ff5a4f', '#e0182d', '#8f0a1c'], price: 42, slice: '€6.50',
      line: 'Three hundred Sintra strawberries, halved by hand and set in their own jam.',
      notes: ['Vanilla custard', 'Butter crust', 'Picked Tuesday'],
      tops: ['top-strawberry', 'top-strawberry-half', 'top-strawberry-half', 'top-strawberry', 'top-strawberry-half', 'top-strawberry', 'top-strawberry', 'top-strawberry-half', 'top-strawberry-half']
    },
    {
      name: 'Blueberry', title: 'Blueberry pie', pie: 'pie-blueberry', ink: '#f2eeff', paper: '#4f35d6', word: '#e6dfff',
      flood: ['#8672ff', '#4f35d6', '#1f1166'], price: 44, slice: '€7',
      line: 'Wild blueberries cooked down slowly, then buried under a second pound of fresh ones.',
      notes: ['Lemon zest', 'Icing sugar', 'Not too sweet'],
      tops: ['top-blueberries', 'top-blueberry', 'top-blueberry', 'top-blueberries', 'top-blueberry', 'top-blueberries', 'top-blueberries', 'top-blueberry', 'top-blueberry']
    },
    {
      name: 'Lemon', title: 'Lemon tart', pie: 'pie-lemon', ink: '#3a2100', paper: '#ffc71f', word: '#fffbe6',
      flood: ['#ffe66b', '#ffc71f', '#f08c00'], price: 38, slice: '€6',
      line: 'Sharp Algarve lemon curd under a ring of meringue, torched to order.',
      notes: ['Toasted meringue', 'Very sharp', 'Shortcrust'],
      tops: ['top-lemon-slice', 'top-lemon-leaf', 'top-lemon-leaf', 'top-lemon-slice', 'top-lemon-leaf', 'top-lemon-slice', 'top-lemon-slice', 'top-lemon-leaf', 'top-lemon-leaf']
    },
    {
      name: 'Chocolate', title: 'Chocolate tart', pie: 'pie-chocolate', ink: '#ffeedb', paper: '#713617', word: '#f6dcc0',
      flood: ['#b0652f', '#713617', '#260f05'], price: 46, slice: '€7.50',
      line: 'Seventy per cent ganache, roasted Piedmont hazelnuts and a pinch of sea salt.',
      notes: ['Dark ganache', 'Hazelnut', 'Sea salt'],
      tops: ['top-chocolate', 'top-hazelnut', 'top-hazelnut', 'top-chocolate', 'top-hazelnut', 'top-chocolate', 'top-chocolate', 'top-hazelnut', 'top-hazelnut']
    }
  ];

  // Per topping: x, y (in pie diameters from centre), size, rotation, parallax depth, blur px, in front of the pie
  const SCATTER = [
    [-0.8, -0.4, 0.21, -18, 1, 0, 0], [0.84, -0.34, 0.17, 24, 0.8, 0, 0], [-1.02, 0.2, 0.12, 40, 0.5, 1.5, 0],
    [0.74, 0.36, 0.2, -32, 1.25, 0, 1], [-0.6, 0.5, 0.1, 12, 0.6, 0, 0], [1.14, 0.04, 0.11, -8, 0.45, 2, 0],
    [-1.3, -0.14, 0.3, 28, 1.8, 6, 1], [0.5, -0.55, 0.09, 60, 0.55, 0, 0], [1.36, 0.46, 0.26, 14, 1.7, 5, 1]
  ];

  const N = FLAVORS.length;
  const $ = (id) => document.getElementById(id);
  const root = $('crosta'), track = $('track'), flood = $('flood');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const gradient = (f) => `radial-gradient(circle at 50% var(--cy), ${f.flood[0]} 0%, ${f.flood[1]} 38%, ${f.flood[2]} 100%)`;
  const retrigger = (el) => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; };

  const words = [], tops = [], pies = [], stops = [];
  FLAVORS.forEach((f, i) => {
    const w = document.createElement('div');
    w.className = 'cr-word';
    w.style.cssText = `--len:${f.name.length};color:${f.word}`;
    w.innerHTML = [...f.name.toLowerCase()].map((c, k) => `<span style="--li:${k}">${c}</span>`).join('');
    $('words').appendChild(w);
    words.push(w);

    tops.push(f.tops.map((img, n) => {
      const [x, y, s, r, d, b, front] = SCATTER[n];
      const el = document.createElement('div');
      el.className = 'cr-top' + (front ? ' is-front' : '');
      el.style.cssText = `--x:${x};--y:${y};--s:${s};--r:${r}deg;--d:${d};--b:${b}px;--n:${n}`;
      el.innerHTML = `<span class="cr-par"><img src="${IMG}${img}.webp" alt="" draggable="false"></span>`;
      $('scatter').appendChild(el);
      return el;
    }));

    const pie = document.createElement('div');
    pie.className = 'cr-pie';
    const src = `${IMG}${f.pie}.webp`;
    pie.innerHTML = `<div class="cr-spin"><img class="cr-body" src="${src}" alt="" draggable="false"><img class="cr-wedge" src="${src}" alt="" draggable="false"></div>`;
    $('pies').appendChild(pie);
    pies.push(pie);

    const stop = document.createElement('button');
    stop.type = 'button';
    stop.className = 'cr-stop';
    stop.setAttribute('role', 'tab');
    stop.style.setProperty('--k', i);
    stop.textContent = f.name;
    stop.addEventListener('click', () => goTo(i));
    $('ring').appendChild(stop);
    stops.push(stop);
  });

  let cur = 0, busy = false, lock = null, lockTimer = 0, slice = false, holeTimer = 0, boxCount = 0;

  function paintPrice(i) {
    const f = FLAVORS[i], price = $('price');
    price.firstElementChild.textContent = slice ? f.slice : '€' + f.price;
    price.lastElementChild.textContent = slice ? 'an eighth' : 'serves eight';
    retrigger(price);
  }

  function setSlice(on, i = cur) {
    slice = on;
    clearTimeout(holeTimer);
    if (on) {
      root.classList.add('has-hole');
      requestAnimationFrame(() => root.classList.add('is-slice'));
    } else {
      root.classList.remove('is-slice');
      holeTimer = setTimeout(() => { if (!slice) root.classList.remove('has-hole'); }, 650);
    }
    document.querySelectorAll('.cr-sizes button').forEach((b) => {
      const active = (b.dataset.size === 'slice') === on;
      b.classList.toggle('is-on', active);
      b.setAttribute('aria-checked', String(active));
    });
    paintPrice(i);
  }

  function paintMeta(i) {
    const f = FLAVORS[i];
    root.style.setProperty('--ink', f.ink);
    root.style.setProperty('--paper', f.paper);
    root.style.setProperty('--turn', i);
    stops.forEach((s, k) => {
      s.classList.toggle('is-on', k === i);
      s.setAttribute('aria-selected', String(k === i));
      s.style.setProperty('--away', Math.abs(k - i));
    });
    $('pies').setAttribute('aria-label', f.title + ', seen from above');
    $('count-n').textContent = String(i + 1).padStart(2, '0');
    $('count-name').textContent = f.title;
    $('line').textContent = f.line;
    $('notes').innerHTML = f.notes.map((n) => `<li>${n}</li>`).join('');
    [...$('info').children].forEach(retrigger);
    $('hint').textContent = i === N - 1 ? 'That is all four' : 'Scroll for the next pie';
  }

  function finish(prev, next, floodIn) {
    pies[prev].className = 'cr-pie';
    pies[next].className = 'cr-pie is-now';
    flood.style.background = gradient(FLAVORS[next]);
    floodIn.remove();
    root.style.setProperty('--sweep', '361deg');
    root.style.setProperty('--spin', '0deg');
    root.style.setProperty('--flood', '1');
    root.style.setProperty('--pulse', '1');
    cur = next;
    busy = false;
    sync();
  }

  // Clock-hand wipe: the old pie is cut away as the new one is revealed, while both spin a full turn
  function run(next) {
    const prev = cur, dir = next > prev ? 1 : -1;
    busy = true;
    root.dataset.dir = dir;
    paintMeta(next);
    setSlice(false, next);

    words[prev].classList.replace('is-on', 'is-off');
    words[next].classList.remove('is-off');
    words[next].classList.add('is-on');
    tops[prev].forEach((t) => t.classList.remove('is-on'));
    tops[next].forEach((t) => t.classList.add('is-on'));

    pies[prev].className = 'cr-pie is-out';
    pies[next].className = 'cr-pie is-in';
    const floodIn = document.createElement('div');
    floodIn.className = 'cr-flood cr-flood-in';
    floodIn.style.background = gradient(FLAVORS[next]);
    flood.after(floodIn);

    const duration = reduceMotion ? 1 : DURATION;
    const t0 = performance.now();
    const frame = (now) => {
      const p = clamp((now - t0) / duration, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      root.style.setProperty('--sweep', e * 361 + 'deg');
      root.style.setProperty('--spin', dir * 360 * e + 'deg');
      root.style.setProperty('--flood', e);
      root.style.setProperty('--pulse', 1 - 0.07 * Math.sin(Math.PI * p));
      if (p < 1) requestAnimationFrame(frame);
      else finish(prev, next, floodIn);
    };
    requestAnimationFrame(frame);
  }

  // Scroll position picks the flavour: the track is split into N-1 equal steps
  const stepPx = () => (track.offsetHeight - innerHeight) / (N - 1);
  const fromScroll = () => clamp(Math.round(scrollY / stepPx()), 0, N - 1);
  function sync() {
    const want = lock !== null ? lock : fromScroll();
    if (!busy && want !== cur) run(want);
  }
  function goTo(i) {
    i = clamp(i, 0, N - 1);
    lock = i;
    clearTimeout(lockTimer);
    lockTimer = setTimeout(() => { lock = null; sync(); }, 1600);
    scrollTo({ top: i * stepPx(), behavior: reduceMotion ? 'auto' : 'smooth' });
    sync();
  }
  addEventListener('scroll', () => sync(), { passive: true });

  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const base = lock !== null ? lock : cur;
    if (e.key === 'ArrowRight') goTo(base + 1);
    else if (e.key === 'ArrowLeft') goTo(base - 1);
  });
  let dragX = null;
  $('pies').addEventListener('pointerdown', (e) => { dragX = e.clientX; });
  addEventListener('pointerup', (e) => {
    if (dragX === null) return;
    const dx = e.clientX - dragX;
    dragX = null;
    if (Math.abs(dx) > 50) goTo((lock !== null ? lock : cur) + (dx < 0 ? 1 : -1));
  });

  // Buy panel
  document.querySelectorAll('.cr-sizes button').forEach((b) =>
    b.addEventListener('click', () => setSlice(b.dataset.size === 'slice')));
  $('add').addEventListener('click', () => {
    boxCount += 1;
    const count = $('box-count');
    count.textContent = boxCount;
    $('box').setAttribute('aria-label', `Your box, ${boxCount} items`);
    count.classList.remove('is-bump');
    void count.offsetWidth;
    count.classList.add('is-bump');
  });

  // Toppings drift against the pointer for depth
  if (!reduceMotion) {
    let tx = 0, ty = 0, mx = 0, my = 0;
    addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; });
    (function drift() {
      mx += (tx - mx) * 0.08;
      my += (ty - my) * 0.08;
      root.style.setProperty('--mx', mx.toFixed(4));
      root.style.setProperty('--my', my.toFixed(4));
      requestAnimationFrame(drift);
    })();
  }

  // Initial state, then let the entrance animations run
  cur = fromScroll();
  paintMeta(cur);
  setSlice(false, cur);
  root.classList.remove('has-hole');
  pies[cur].className = 'cr-pie is-now';
  flood.style.background = gradient(FLAVORS[cur]);
  words[cur].classList.add('is-on');
  tops[cur].forEach((t) => t.classList.add('is-on'));
  const ready = () => requestAnimationFrame(() => root.classList.add('is-ready'));
  if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]).then(ready);
  else ready();
})();
