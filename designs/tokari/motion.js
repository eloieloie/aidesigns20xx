(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-calm');

  const EASE = {
    in2: 'cubic-bezier(.55,.085,.68,.53)',
    out2: 'cubic-bezier(.5,1,.89,1)',
    out4: 'cubic-bezier(.25,1,.5,1)',
    expo: 'cubic-bezier(.16,1,.3,1)',
    sine: 'cubic-bezier(.39,.575,.565,1)',
  };
  const ease = {
    out3: (t) => 1 - Math.pow(1 - t, 3),
    inOut3: (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  };

  /* ---------- tiny tweener for values WAAPI can't drive (clip-path edges, counters) ---------- */
  function tween(obj, to, dur, easeFn, onUpdate) {
    const from = {};
    for (const k in to) from[k] = obj[k];
    const t0 = performance.now(), tw = { dead: false };
    (obj.__tw || (obj.__tw = new Set())).add(tw);
    const step = (now) => {
      if (tw.dead) return;
      const p = Math.max(0, Math.min(1, (now - t0) / (dur * 1000))), e = easeFn(p);
      for (const k in to) obj[k] = from[k] + (to[k] - from[k]) * e;
      onUpdate();
      if (p < 1) requestAnimationFrame(step); else obj.__tw.delete(tw);
    };
    requestAnimationFrame(step);
  }
  const kill = (obj) => { if (obj.__tw) { obj.__tw.forEach((t) => { t.dead = true; }); obj.__tw.clear(); } };

  /* ---------- liquid morph: a clipped slab that stretches to the next item ---------- */
  const clip = (e, r) => `inset(${e.t}px ${e.r}px ${e.b}px ${e.l}px round ${r}px)`;
  function morph(el, f, animate, radius) {
    const h = el.__e;
    el.__e = f;
    if (el.__st) kill(el.__st);
    if (!animate || still() || !h) {
      el.__st = { ...f };
      el.style.clipPath = clip(f, radius);
      el.style.opacity = '1';
      return;
    }
    const g = el.__st || (el.__st = { ...h });
    const paint = () => { el.style.clipPath = clip(g, radius); };
    const vertical = Math.abs(f.t - h.t) > Math.abs(f.l - h.l);
    const fwd = vertical ? f.t > h.t : f.l > h.l;
    const [lead, trail] = vertical ? (fwd ? ['b', 't'] : ['t', 'b']) : (fwd ? ['r', 'l'] : ['l', 'r']);
    const cross = vertical ? ['l', 'r'] : ['t', 'b'];
    tween(g, { [lead]: f[lead] }, .36, ease.out3, paint);
    tween(g, { [trail]: f[trail] }, .55, ease.inOut3, paint);
    tween(g, { [cross[0]]: f[cross[0]], [cross[1]]: f[cross[1]] }, .45, ease.inOut3, paint);
  }

  function pill(animate = true) {
    const nav = $('.nav'), el = $('.nav__pill');
    if (!nav || !el) return;
    const act = $('a[aria-current]', nav);
    if (!act || !act.offsetWidth) { el.style.opacity = '0'; el.__e = null; return; }
    const l = act.offsetLeft, t = act.offsetTop, w = act.offsetWidth, h = act.offsetHeight;
    morph(el, { l, r: nav.clientWidth - (l + w), t, b: nav.clientHeight - (t + h) }, animate, 999);
  }

  function seg(el, animate = true, prev = null) {
    let th = el.querySelector(':scope > .seg__thumb');
    if (!th) {
      th = document.createElement('span');
      th.className = 'seg__thumb';
      th.setAttribute('aria-hidden', 'true');
      el.prepend(th);
      el.classList.add('has-thumb');
      if (prev) { th.__e = prev; th.__st = { ...prev }; th.style.clipPath = clip(prev, 99); th.style.opacity = '1'; }
    }
    const act = el.querySelector(':scope > [aria-pressed="true"], :scope > [aria-current]');
    if (!act || !act.offsetWidth) { th.style.opacity = '0'; th.__e = null; return null; }
    const l = act.offsetLeft, t = act.offsetTop, w = act.offsetWidth, h = act.offsetHeight;
    morph(th, { l, r: el.clientWidth - (l + w), t, b: el.clientHeight - (t + h) }, animate, 99);
    return th.__e;
  }

  // Thumb positions survive a page re-render so a tab or filter click morphs instead of jumping
  const mem = new Map();
  function syncSegs(root, scope, animate) {
    $$('.seg', root).forEach((el, i) => {
      const k = scope + ':' + i + ':' + el.querySelectorAll(':scope > :not(.seg__thumb)').length;
      const rect = seg(el, animate, animate ? mem.get(k) : null);
      if (rect) mem.set(k, rect); else mem.delete(k);
    });
  }

  /* ---------- entrance choreography ---------- */
  const ROWS = 'tbody tr, .reqs li, .costs li, .row, .faq, .agents > li';
  const COUNTS = '.mid, .big, .mid2, .ov-wallet__amt, [data-count]';
  const CARDS = '.card, .slab, .ov-wallet';
  const timers = new Set(), pending = new Set();
  let io = null, leaving = null;
  const at = (ms, f) => { const id = setTimeout(() => { timers.delete(id); f(); }, ms); timers.add(id); };
  const isTabBar = (el) => !!el.querySelector(':scope > [role="tablist"]');
  const topLevel = (list) => list.filter((el) => !list.some((o) => o !== el && o.contains(el)));

  function split(h) {
    const text = h.textContent;
    if (h.dataset.split === text) return $$('.ch', h);
    const esc = (c) => c.replace(/[&<>]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[x]));
    h.setAttribute('aria-label', text);
    h.innerHTML = text.trim().split(' ').map((w) => `<span class="word" aria-hidden="true">${[...w].map((c) => `<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ');
    h.dataset.split = text;
    return $$('.ch', h);
  }
  function reveal(h) {
    split(h).forEach((c, i) => c.animate(
      [{ transform: 'translateY(115%) rotate(6deg)' }, { transform: 'none' }],
      { duration: 850, delay: i * 22, easing: EASE.out4, fill: 'backwards' }));
  }

  function count(el, dur = 1.2) {
    const txt = el.__cnt ? el.dataset.final : el.textContent.trim();
    const m = txt.match(/^([^\d.,-]*)(-?\d[\d,]*(?:\.\d+)?)([^\d]*)$/);
    if (!m) return;
    const [, pre, num, suf] = m, dec = (num.split('.')[1] || '').length, grouped = num.includes(',');
    const fmt = (v) => pre + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: grouped }) + suf;
    const target = parseFloat(num.replace(/,/g, '')), o = { v: 0 };
    el.__cnt = o;
    el.dataset.final = txt;
    el.textContent = fmt(0);
    el.__w = el.textContent;
    tween(o, { v: target }, dur, ease.out3, () => {
      if (el.__cnt !== o) return;
      if (el.textContent !== el.__w) { kill(o); el.__cnt = null; return; }
      el.textContent = o.v === target ? txt : fmt(o.v);
      el.__w = el.textContent;
      if (o.v === target) el.__cnt = null;
    });
  }

  // Rows by position: each new row waits a beat, items in a row a shorter one
  function stagger(els, rowGap, colGap, cap) {
    const items = els.map((el) => ({ el, r: el.getBoundingClientRect() })).sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
    const out = new Map();
    let row = -1, last = -Infinity, col = 0;
    for (const it of items) {
      if (it.r.top - last > 40) { row++; last = it.r.top; col = 0; } else col++;
      out.set(it.el, Math.min(cap, row * rowGap + col * colGap));
    }
    return out;
  }

  /* exit: current cards sink and fade, lightly staggered, before the next page builds */
  function cancelExit() {
    if (!leaving) return;
    leaving.forEach((a) => a.cancel());
    leaving = null;
  }
  function exit(host, mode) {
    if (still() || !host) return Promise.resolve(true);
    const list = topLevel($$(`${CARDS}, .toolbar`, host).filter((el) => {
      if (mode !== 'page' && isTabBar(el)) return false;
      const r = el.getBoundingClientRect();
      return el.getClientRects().length && r.bottom > -100 && r.top < innerHeight + 200;
    }));
    if (!list.length) return Promise.resolve(true);
    const m = stagger(list, .02, .012, .05);
    const anims = list.map((el) => el.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px) scale(.985)' }],
      { duration: 170, delay: m.get(el) * 1000, easing: EASE.in2, fill: 'forwards' }));
    leaving = anims;
    return Promise.all(anims.map((a) => a.finished)).then(() => { if (leaving === anims) leaving = null; return true; }, () => false);
  }

  function play(el, delay) {
    const ms = delay * 1000;
    if (el.classList.contains('toolbar')) {
      el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: ms, easing: EASE.expo, fill: 'backwards' });
      return;
    }
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 750, delay: ms, easing: EASE.out2, fill: 'backwards' });
    el.animate(
      [{ transform: 'perspective(1100px) translateY(34px) rotateX(9deg) scale(.962)', transformOrigin: '50% 0%' }, { transform: 'none', transformOrigin: '50% 0%' }],
      { duration: 1575, delay: ms, easing: EASE.expo, fill: 'backwards' });
    $$(ROWS, el).slice(0, 24).forEach((r, i) => r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 675, delay: ms + 300 + i * 45, easing: EASE.sine, fill: 'backwards' }));
    const nums = $$(COUNTS, el);
    at(ms, () => {
      el.classList.add('is-in');
      el.dispatchEvent(new Event('seen'));
      nums.forEach((n) => count(n));
    });
  }

  function leave() {
    timers.forEach(clearTimeout); timers.clear();
    if (io) { io.disconnect(); io = null; }
    pending.forEach((el) => { el.style.opacity = ''; });
    pending.clear();
  }

  function hold(list) {
    io = new IntersectionObserver((entries) => {
      const hit = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!hit.length) return;
      hit.forEach((el) => io.unobserve(el));
      const m = stagger(hit, .105, .09, .525);
      hit.forEach((el) => { pending.delete(el); el.style.opacity = ''; play(el, m.get(el)); });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .01 });
    list.forEach((el) => { el.style.opacity = '0'; pending.add(el); io.observe(el); });
  }

  // mode: 'page' = heading + everything, 'tab' = same page new tab, 'refresh' = state change in place
  function enter(host, { mode = 'page' } = {}) {
    leave();
    cancelExit();
    const sel = mode === 'page' ? `${CARDS}, .toolbar` : CARDS;
    const els = topLevel($$(sel, host).filter((el) => el.getClientRects().length && !(mode !== 'page' && isTabBar(el))));
    host.getAnimations({ subtree: true }).forEach((a) => { if (!(a instanceof CSSAnimation) && !(a instanceof CSSTransition)) a.cancel(); });
    els.forEach((el) => { el.classList.remove('is-in'); el.style.opacity = ''; });
    if (still() || mode === 'refresh') {
      els.forEach((el) => { el.classList.add('is-in'); el.dispatchEvent(new Event('seen')); });
      return;
    }
    if (mode === 'page') {
      const h = $('.hello h1', host);
      if (h) reveal(h);
      $$('.hello p, .hello__act', host).forEach((s) => s.animate(
        [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 700, delay: 260, easing: EASE.expo, fill: 'backwards' }));
    }
    const below = (el) => el.getBoundingClientRect().top > innerHeight * .92;
    const bars = els.filter((el) => el.classList.contains('toolbar')), cards = els.filter((el) => !el.classList.contains('toolbar'));
    bars.forEach((el) => play(el, .03));
    const vis = cards.filter((el) => !below(el)), wait = cards.filter(below);
    const m = stagger(vis, .1125, .0825, .9);
    vis.forEach((el) => play(el, .04 + m.get(el)));
    if (wait.length) hold(wait);
  }

  /* ---------- keep morphs honest when sizes change ---------- */
  const resyncAll = () => { pill(false); $$('.seg').forEach((s) => seg(s, false)); };
  addEventListener('resize', resyncAll);
  if (document.fonts) document.fonts.ready.then(resyncAll);
  const nav = $('.nav');
  if (nav && window.ResizeObserver) new ResizeObserver(() => pill(false)).observe(nav);

  window.TokariMotion = { still, tween, kill, pill, seg, syncSegs, enter, exit, cancelExit, leave };
})();
