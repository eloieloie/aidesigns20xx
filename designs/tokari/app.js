(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtMoney = (n, d = 0) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

  /* ---------- theme ---------- */
  const themeBtn = $('#theme');
  const syncTheme = () => themeBtn.setAttribute('aria-checked', document.documentElement.dataset.theme === 'dark');
  syncTheme();
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('tokari-theme', next); } catch (e) {}
      syncTheme();
    };
    if (document.startViewTransition && !reduce) {
      const vt = document.startViewTransition(apply);
      vt.ready.catch(() => {});
      vt.finished.catch(() => {});
    } else apply();
  });

  /* ---------- search shortcut + sidebar fold ---------- */
  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('.search input').focus(); }
  });
  const app = $('.app');
  const fold = () => {
    const mini = app.classList.toggle('is-mini');
    $('.side__fold').setAttribute('aria-label', mini ? 'Expand the sidebar' : 'Fold the sidebar');
    setTimeout(drawFlow, 360);
  };
  $('.side__fold').addEventListener('click', fold);
  $('.brand').addEventListener('click', () => { if (app.classList.contains('is-mini')) fold(); });


  /* ---------- count-up ---------- */
  const countEls = $$('[data-count]');
  const fmtCount = (el, v) => {
    const d = +(el.dataset.dec || 0);
    return (el.dataset.pre || '') + v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) + (el.dataset.suf || '');
  };
  const countUp = (el) => {
    const to = +el.dataset.count;
    if (reduce) return;
    const t0 = performance.now(), dur = 1100;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = fmtCount(el, to * (1 - Math.pow(2, -10 * p)));
      if (p < 1) requestAnimationFrame(tick); else el.textContent = fmtCount(el, to);
    };
    el.textContent = fmtCount(el, 0);
    requestAnimationFrame(tick);
  };
  countEls.forEach(countUp);

  /* ---------- capsule column charts ---------- */
  // each column: a = top edge of the spend fill (% from top), b = top edge of the stacked "saved" segment
  const buildCap = (root, cols, onSelect) => {
    root.innerHTML = '<div class="cap__cols"></div>';
    const wrap = root.firstChild;
    cols.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cap__col';
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', c.name);
      b.innerHTML = '<span class="cap__track"><span class="cap__a"></span><span class="cap__b"></span></span><div class="cap__tip"></div><span class="cap__label" aria-hidden="true"></span>';
      b.querySelector('.cap__label').textContent = c.label;
      b.addEventListener('click', () => select(i));
      wrap.appendChild(b);
    });
    const els = $$('.cap__col', root);
    const select = (i) => {
      els.forEach((e, j) => {
        const on = i === j;
        e.classList.toggle('is-act', on);
        e.setAttribute('aria-pressed', on);
      });
      const c = cols[i], e = els[i];
      e.style.setProperty('--f', (100 - c.b) / 100);
      e.querySelector('.cap__tip').innerHTML = onSelect(c);
    };
    const paint = () => cols.forEach((c, i) => {
      const [a, b] = $$('.cap__a, .cap__b', els[i]);
      const d = reduce ? '0ms' : (i * 55) + 'ms';
      a.style.transitionDelay = b.style.transitionDelay = d;
      a.style.clipPath = `inset(${c.a}% 0 0 0 round 999px)`;
      b.style.clipPath = `inset(${c.b}% 0 ${100 - c.a}% 0 round 999px)`;
    });
    requestAnimationFrame(() => requestAnimationFrame(paint));
    return { select, els };
  };

  /* spend & savings */
  const days7 = [
    ['Fri', 'Fri, Nov 20', 33.01, 9.56, 356.4, 118.2],
    ['Sat', 'Sat, Nov 21', 64.26, 51.85, 160.1, 63.5],
    ['Sun', 'Sun, Nov 22', 63.44, 51.13, 164.9, 62.8],
    ['Mon', 'Mon, Nov 23', 29.31, 5.77, 379.2, 121.4],
    ['Tue', 'Tue, Nov 24', 33.4, 9.9, 351.8, 119.9],
    ['Wed', 'Wed, Nov 25', 30.2, 3.8, 369.5, 122.8],
    ['Thu', 'Thu, Nov 26 · so far', 61.5, 48.0, 214.6, 77.64],
  ];
  const lcg = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const mk = (n, labelFn, nameFn, seed, scale) => {
    const r = lcg(seed);
    return Array.from({ length: n }, (_, i) => {
      const s = 0.25 + r() * 0.6, v = 0.1 + r() * 0.16;
      const a = (1 - s) * 100;
      return [labelFn(i), nameFn(i), a, Math.max(2, a - v * 100), +(scale * s).toFixed(2), +(scale * v).toFixed(2)];
    });
  };
  const spans = {
    '24h': { rows: mk(8, (i) => ['12a', '3a', '6a', '9a', '12p', '3p', '6p', '9p'][i], (i) => ['12 – 3 am', '3 – 6 am', '6 – 9 am', '9 am – 12 pm', '12 – 3 pm', '3 – 6 pm', '6 – 9 pm', '9 pm – 12 am'][i], 7, 90), total: '$236', saved: '$82 saved', delta: '↑ 2.1%', up: true },
    '7d': { rows: days7, total: '$2,168', saved: '$749 saved', delta: '↓ 4.3%' },
    '30d': { rows: mk(30, (i) => (i % 5 === 0 ? 'Oct ' + (28 + i > 31 ? 28 + i - 31 : 28 + i) : ''), (i) => 'Day ' + (i + 1), 21, 180), total: '$8,379', saved: '$3,012 saved', delta: '↓ 1.8%' },
  };
  const capSpend = $('#cap-spend');
  let spanKey = '7d';
  const drawSpend = () => {
    const s = spans[spanKey];
    capSpend.setAttribute('aria-label', 'Spend and cache savings, ' + spanKey);
    $('#spend-total').textContent = s.total;
    $('#spend-saved').textContent = s.saved;
    const dl = $('#spend-delta');
    dl.textContent = s.delta;
    dl.className = 'chip ' + (s.up ? 'chip--warn' : 'chip--good');
    const cols = s.rows.map(([label, name, a, b, spend, saved]) => ({ label, name: label || name, full: name, a, b, spend, saved }));
    const cap = buildCap(capSpend, cols, (c) => `<small>${c.full}</small><b>${fmtMoney(c.spend, 2)}</b><span><i></i>${fmtMoney(c.saved, 2)} saved</span>`);
    cap.select(cols.length - 1);
  };
  $$('[data-span]').forEach((b) => b.addEventListener('click', () => {
    spanKey = b.dataset.span;
    $$('[data-span]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    window.TokariMotion && window.TokariMotion.seg(b.parentElement, true);
    drawSpend();
  }));
  drawSpend();

  /* model speed & cache */
  const models = [
    { n: 'Kestrel', speed: 78, a: 58.79, ms: 1100, q: 94, qa: 5 },
    { n: 'Kestrel Lite', speed: 164, a: 13.36, ms: 560, q: 78, qa: 20 },
    { n: 'Atlas', speed: 96, a: 49.28, ms: 880, q: 90, qa: 9 },
    { n: 'Atlas mini', speed: 182, a: 3.85, ms: 500, q: 68, qa: 30 },
    { n: 'Ion', speed: 64, a: 66.19, ms: 1300, q: 84, qa: 14 },
    { n: 'Wren 2', speed: 120, a: 36.6, ms: 740, q: 72, qa: 27 },
  ];
  const capSpeed = $('#cap-speed');
  const tierOf = (s) => (s > 150 ? 'Fast' : s > 100 ? 'Steady' : 'Deliberate');
  let speedCap;
  const drawSpeed = (mode, keep) => {
    const cols = models.map((m) => mode === 'speed'
      ? { label: m.n, name: m.n, a: m.a, b: m.a, t: `<small>${m.n}</small><b>${m.speed} tok/s</b><span>${tierOf(m.speed)} · ${m.ms}ms median</span>` }
      : { label: m.n, name: m.n, a: m.qa, b: m.qa, t: `<small>${m.n}</small><b>${m.q} / 100</b><span>${m.q > 85 ? 'Frontier' : m.q > 75 ? 'Strong' : 'Light'} · quality index</span>` });
    capSpeed.setAttribute('aria-label', mode === 'speed' ? 'Models by speed' : 'Models by quality');
    speedCap = buildCap(capSpeed, cols, (c) => c.t);
    speedCap.select(keep);
  };
  let activeModel = 3;
  drawSpeed('speed', activeModel);
  capSpeed.addEventListener('click', (e) => {
    const i = $$('.cap__col', capSpeed).indexOf(e.target.closest('.cap__col'));
    if (i >= 0) activeModel = i;
  });
  $$('[data-mode]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    window.TokariMotion && window.TokariMotion.seg(b.parentElement, true);
    drawSpeed(b.dataset.mode, activeModel);
  }));

  /* ---------- budget pills ---------- */
  const pills = $('#dpills');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('i');
    p.className = 'dpills__p';
    pills.appendChild(p);
    setTimeout(() => p.classList.toggle('is-on', i < 23), reduce ? 0 : 250 + i * 22);
  }
  const mark = document.createElement('i');
  mark.className = 'dpills__mark';
  mark.style.left = 'calc(' + (26 / 30 * 100) + '% - 1px)';
  pills.appendChild(mark);

  /* ---------- peak ticks ---------- */
  const peak = [.934, .836, .769, .662, .58, .49, .41, .35, .27, .2, .15, .12, .1, .12, .16, .21, .3, .38, .44, .52, .6, .7, .86, 1, .84];
  const ticks = $('#ticks');
  peak.forEach((v, i) => {
    const t = document.createElement('i');
    if (v === 1) t.className = 'is-max';
    t.style.transform = reduce ? `scale(1, ${v})` : 'scale(1, 0)';
    ticks.appendChild(t);
    if (!reduce) setTimeout(() => {
      t.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1), background .3s';
      t.style.transform = `scale(1, ${v})`;
    }, 120 + i * 20);
  });

  /* ---------- token routing ---------- */
  const routes = [
    ['Kestrel Lite', '36.8M · 27%', 27, true],
    ['Atlas 4.1', '24.9M · 18%', 18],
    ['Atlas mini', '23.3M · 17%', 17],
    ['Kestrel 3.7', '20.2M · 15%', 15],
    ['Wren 2 70B', '18.2M · 13%', 13],
    ['Ion r2', '11.7M · 9%', 9],
  ];
  const flow = $('#flow');
  flow.innerHTML = '<svg aria-hidden="true"></svg><div class="flow__gw"><b>Gateway</b><small>424,675 requests</small></div>' +
    routes.map(([n, s, , hot], i) => `<button type="button" class="flow__n${hot ? ' is-hot' : ''}" style="top:${i * 41}px" aria-label="${n}: ${s}"><b>${n}</b><small>${s}</small></button>`).join('');
  function drawFlow() {
    const W = flow.clientWidth, H = flow.clientHeight;
    const gw = $('.flow__gw', flow).offsetWidth;
    const nodeW = $('.flow__n', flow).offsetWidth;
    const x0 = gw, x1 = W - nodeW, y0 = H / 2;
    const d = (i) => {
      const y1 = i * 41 + 20, k = (x1 - x0);
      return `M${x0} ${y0} C${x0 + k * .55} ${y0},${x1 - k * .5} ${y1},${x1} ${y1}`;
    };
    const order = routes.map((_, i) => i).sort((a, b) => (routes[a][3] ? 1 : 0) - (routes[b][3] ? 1 : 0));
    $('svg', flow).setAttribute('viewBox', `0 0 ${W} ${H}`);
    $('svg', flow).innerHTML =
      order.map((i) => `<path class="${routes[i][3] ? 'p-hot' : 'p-base'}" stroke-width="${(3 + routes[i][2] * .62).toFixed(1)}" d="${d(i)}"/>`).join('') +
      order.map((i) => `<path class="p-dash" d="${d(i)}"/>`).join('');
  }
  drawFlow();
  new ResizeObserver(drawFlow).observe(flow);
  document.fonts && document.fonts.ready.then(drawFlow);

  /* ---------- cache gauge ---------- */
  const g = $('#gauge');
  const N = 40, R1 = 74, R2 = 98, cx = 105, cy = 104;
  let gs = '';
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), ang = Math.PI * (1 - t);
    const x1 = cx + Math.cos(ang) * R1, y1 = cy - Math.sin(ang) * R1;
    const x2 = cx + Math.cos(ang) * R2, y2 = cy - Math.sin(ang) * R2;
    gs += `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="var(--track)" stroke-width="3.6" stroke-linecap="round" style="transition:stroke .3s ${reduce ? 0 : 400 + i * 18}ms"/>`;
  }
  g.innerHTML = gs;
  const lit = Math.round(N * .66);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $$('line', g).forEach((l, i) => {
      if (i >= lit) { l.setAttribute('stroke', 'var(--track)'); return; }
      l.setAttribute('stroke', i >= lit - 3 ? 'var(--accent-2)' : 'var(--mid)');
    });
  }));

  /* ---------- latest requests (live) ---------- */
  const pool = [
    ['Code Review Bot', 'Ion r2', 1.4, 0.012, 3000],
    ['Docs Search', 'Wren 2 70B', 1.5, 0.0006, 1100],
    ['Workflow Router', 'Atlas mini', 3.1, 0.0019, 560],
    ['Support Copilot', 'Kestrel Lite', 5.2, 0.006, 1800],
    ['SQL & BI Analyst', 'Atlas 4.1', 3.8, 0.011, 2400],
    ['Invoice Extractor', 'Atlas mini', 6.0, 0.004, 900],
  ];
  const fmtCost = (c) => '$' + (c < 0.001 ? c.toFixed(4) : c < 0.01 ? c.toFixed(4) : c.toFixed(3));
  const fmtMs = (ms) => (ms >= 1000 ? (ms / 1000).toFixed(1) + 's' : Math.round(ms) + 'ms');
  const rowHTML = (r) => `<li${r.fresh ? ' class="is-new"' : ''}><span class="code${r.code !== 200 ? ' is-bad' : ''}">${r.code}</span><span><b>${r.agent}</b><small>${r.model} · ${r.tokens}k tokens</small></span><span class="r"><b>${fmtCost(r.cost)}</b><small>${fmtMs(r.ms)}</small></span></li>`;
  const seed = [
    { agent: 'Code Review Bot', model: 'Ion r2', tokens: '4.4', cost: 0.012, ms: 3000 },
    { agent: 'Docs Search', model: 'Wren 2 70B', tokens: '977', cost: 0.0004, ms: 1100, raw: true },
    { agent: 'Workflow Router', model: 'Atlas mini', tokens: '2.8', cost: 0.0023, ms: 459 },
    { agent: 'Docs Search', model: 'Wren 2 70B', tokens: '2.1', cost: 0.0008, ms: 1000 },
    { agent: 'Workflow Router', model: 'Atlas mini', tokens: '4.1', cost: 0.0014, ms: 728 },
    { agent: 'Workflow Router', model: 'Atlas mini', tokens: '2.8', cost: 0.0021, ms: 531 },
  ].map((r) => ({ ...r, code: 200 }));
  const reqs = $('#reqs');
  const draw = () => {
    reqs.innerHTML = seed.map((r) => {
      const html = rowHTML(r);
      return r.raw ? html.replace(`${r.tokens}k tokens`, `${r.tokens} tokens`) : html;
    }).join('');
  };
  draw();
  if (!reduce) setInterval(() => {
    const p = pool[Math.floor(Math.random() * pool.length)];
    const bad = Math.random() < .08;
    seed.unshift({ agent: p[0], model: p[1], tokens: (p[2] * (.5 + Math.random())).toFixed(1), cost: p[3] * (.5 + Math.random()), ms: p[4] * (.6 + Math.random() * .8), code: bad ? 429 : 200, fresh: true });
    seed.pop();
    draw();
    seed[0].fresh = false;
  }, 4500);

  /* ---------- active agents ---------- */
  const agents = [
    ['Support Copilot', 'Drafts first replies on every ticket', 102, ['Kestrel Lite', 'Kestrel 3.7'], 'SC', 'linear-gradient(135deg,#8a5a44,#3a2418)'],
    ['Invoice Extractor', 'Reads supplier PDFs into rows', 8, ['Atlas mini', 'Atlas 4.1'], 'IE', 'linear-gradient(135deg,#d9c3a8,#a58b6a)'],
    ['SQL & BI Analyst', 'Answers data questions in plain words', 33, ['Atlas 4.1', 'Ion r2'], 'SB', 'linear-gradient(135deg,#a9d0cf,#5f9ea0)'],
    ['Forecast Writer', '29% of runs failing', 16, ['Atlas 4.1'], 'FW', 'linear-gradient(135deg,#6b4a3a,#2a1a12)', true],
  ];
  $('#agents').innerHTML = agents.map(([n, d, c, ms, ini, bg, bad]) => `
    <li><a class="agent${bad ? ' is-bad' : ''}" href="#/agents/fleet">
      <span class="agent__top">
        <span class="agent__ic"><svg class="i"><use href="#i-bot"/></svg></span>
        <span class="agent__t"><b>${n}</b><small>${d}</small></span>
        <span class="av" style="background:${bg};color:#fff">${ini}</span>
      </span>
      <span class="agent__bot">
        <span class="agent__cost">$${c} <small>today</small></span>
        <span class="agent__models">${ms.map((m, i) => `<span class="tag${i === 0 ? ' tag--on' : ''}">${m}</span>`).join('')}</span>
      </span>
    </a></li>`).join('');
})();
