(function () {
  'use strict';

  const designs = window.DESIGNS || [];
  const total = designs.length;
  if (!total) return;

  const $ = (id) => document.getElementById(id);
  const urlFor = (d) => 'designs/' + d.folder + '/index.html';
  // Each design has a short silent recording: sm for the monitor wall, lg for the big screen
  const clipFor = (d, size) => 'previews/' + size + '/' + d.folder + '.mp4';
  const posterFor = (d) => 'previews/poster/' + d.folder + '.jpg';
  const pad = (n) => String(n).padStart(2, '0');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DWELL = 12000; // ms each departure stays on the big screen
  const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const TYPE_CODE = { Page: 'PAGE', SPA: 'SPA', 'Sample Code': 'CODE' };

  // "Crosta — Pie Shop" -> destination "Crosta", via "Pie Shop"
  function split(d) {
    const i = d.title.indexOf(' — ');
    return i < 0 ? { dest: d.title, via: d.via || '' } : { dest: d.title.slice(0, i), via: d.via || d.title.slice(i + 3) };
  }
  // Fit a destination into n flap cells, dropping whole words like a real board
  function fit(text, n) {
    const s = text.toUpperCase();
    if (s.length <= n) return s;
    let out = '';
    for (const w of s.split(' ')) {
      const next = out ? out + ' ' + w : w;
      if (next.length > n) break;
      out = next;
    }
    return (out || s.slice(0, n)).replace(/[\s/–—-]+$/, '');
  }
  const typeCode = (t) => TYPE_CODE[t] || String(t).slice(0, 4).toUpperCase();
  // Ink that reads on a design's tint
  function inkOn(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return '#f2f0e8';
    const n = parseInt(m[1], 16);
    const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const L = 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
    return L > 0.22 ? '#141414' : '#f2f0e8';
  }
  function paintWait(el, d) {
    el.style.setProperty('--t', d.tint || '#242424');
    el.style.setProperty('--ink', inkOn(d.tint || '#242424'));
  }

  /* ---------------- Split-flap cells ---------------- */
  function makeFlaps(el, n) {
    el.textContent = '';
    const cells = [];
    for (let i = 0; i < n; i++) {
      const c = document.createElement('span');
      c.className = 'c';
      c.dataset.ch = ' ';
      c.innerHTML = '<span class="g"></span><span class="leaf leaf-top"></span><span class="leaf leaf-bottom"></span>';
      c._g = c.firstChild;
      c._top = c.children[1];
      c._bottom = c.children[2];
      el.appendChild(c);
      cells.push(c);
    }
    el._cells = cells;
    return el;
  }
  // One flip: the old upper leaf falls over the hinge, the new lower leaf swings down into place
  const FLIP = 56;
  function flip(c, from, to) {
    c._g.textContent = to;
    if (!c._top.animate) return;
    c._top.textContent = from;
    c._bottom.textContent = to;
    c._top.animate(
      [{ transform: 'rotateX(0deg)', filter: 'brightness(1)' }, { transform: 'rotateX(-90deg)', filter: 'brightness(.45)' }],
      { duration: FLIP / 2, easing: 'ease-in', fill: 'forwards' }
    ).onfinish = function () { this.cancel(); c._top.textContent = ''; };
    c._bottom.animate(
      [{ transform: 'rotateX(90deg)', filter: 'brightness(1.6)' }, { transform: 'rotateX(0deg)', filter: 'brightness(1)' }],
      { duration: FLIP / 2, delay: FLIP / 2, easing: 'ease-out', fill: 'backwards' }
    ).onfinish = function () { c._bottom.textContent = ''; };
  }
  function setFlaps(el, text, opts) {
    const animate = !(opts && opts.animate === false) && !reduceMotion;
    const delay = (opts && opts.delay) || 0;
    const cells = el._cells;
    const target = text.padEnd(cells.length, ' ').slice(0, cells.length);
    cells.forEach((c, i) => {
      const ch = target[i];
      clearTimeout(c._t);
      if (!animate || c.dataset.ch === ch) {
        c._g.textContent = ch.trim();
        c.dataset.ch = ch;
        return;
      }
      let steps = 2 + Math.floor(Math.random() * 5);
      const tick = () => {
        const from = c._g.textContent;
        if (steps-- <= 0) {
          flip(c, from, ch.trim());
          c.dataset.ch = ch;
          return;
        }
        flip(c, from, CHARSET[(Math.random() * CHARSET.length) | 0]);
        c._t = setTimeout(tick, FLIP + 6);
      };
      c._t = setTimeout(tick, delay + i * 22);
    });
  }

  /* ---------------- Station clock ---------------- */
  const ticks = $('clock-ticks');
  for (let i = 0; i < 60; i++) {
    const hour = i % 5 === 0;
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    l.setAttribute('x1', 50); l.setAttribute('x2', 50);
    l.setAttribute('y1', 9);
    l.setAttribute('y2', hour ? 19 : 12.5);
    l.setAttribute('stroke-width', hour ? 3.4 : 1.2);
    l.setAttribute('transform', 'rotate(' + i * 6 + ' 50 50)');
    ticks.appendChild(l);
  }
  const hands = { h: $('hand-h'), m: $('hand-m'), s: $('hand-s') };
  function drawClock() {
    const t = new Date();
    const s = t.getSeconds(), m = t.getMinutes() + s / 60, h = (t.getHours() % 12) + m / 60;
    hands.h.setAttribute('transform', 'rotate(' + h * 30 + ' 50 50)');
    hands.m.setAttribute('transform', 'rotate(' + m * 6 + ' 50 50)');
    hands.s.setAttribute('transform', 'rotate(' + s * 6 + ' 50 50)');
  }
  drawClock();
  setInterval(drawClock, 1000);

  $('imperative').innerHTML = '<strong>' + total + ' live designs.</strong> Pick a departure and it runs here.';

  /* ---------------- Departures board ---------------- */
  const board = $('board');
  const rowsEl = $('rows');
  const narrowBoard = window.matchMedia('(max-width: 560px)');
  let destCells = narrowBoard.matches ? 13 : 20;
  const rowRefs = [];

  function buildRows(animate) {
    rowsEl.textContent = '';
    rowRefs.length = 0;
    designs.forEach((d, i) => {
      const { dest, via } = split(d);
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'row';
      btn.setAttribute('aria-label', pad(i + 1) + ', ' + d.title + ', ' + d.type);
      btn.innerHTML =
        '<span class="row-grid">' +
          '<span class="flaps row-no" aria-hidden="true"></span>' +
          '<span class="row-dest"><span class="flaps" aria-hidden="true"></span>' +
          '<span class="row-via"><span class="tint"></span><span></span></span></span>' +
          '<span class="row-type"><span class="flaps" aria-hidden="true"></span></span>' +
          '<span class="lamp" aria-hidden="true"></span>' +
        '</span>';
      const no = makeFlaps(btn.querySelector('.row-no'), 2);
      const de = makeFlaps(btn.querySelector('.row-dest .flaps'), destCells);
      const ty = makeFlaps(btn.querySelector('.row-type .flaps'), 4);
      const tint = btn.querySelector('.tint');
      if (d.tint) tint.style.setProperty('--t', d.tint); else tint.remove();
      btn.querySelector('.row-via span:last-child').textContent = via || d.description;
      const delay = animate ? 250 + i * 45 : 0;
      setFlaps(no, pad(i + 1), { animate, delay });
      setFlaps(de, fit(dest, destCells), { animate, delay });
      setFlaps(ty, typeCode(d.type), { animate, delay });
      btn.addEventListener('click', () => boardDesign(i, { manual: true }));
      li.appendChild(btn);
      rowsEl.appendChild(li);
      rowRefs.push(btn);
    });
  }

  // Size flap cells so a full row fits the board's width
  function sizeBoard() {
    // row = No. (2.4c) + destination cells + type (4.8c) + lamp + gaps (2.7c) + paddings
    const w = board.clientWidth - 2 * (destCells - 1) - 14 - 40;
    const cell = Math.max(9.5, Math.min(18, w / (9.9 + 1.02 * destCells)));
    board.style.setProperty('--cell', cell.toFixed(2) + 'px');
  }
  new ResizeObserver(sizeBoard).observe(board);
  narrowBoard.addEventListener('change', () => {
    destCells = narrowBoard.matches ? 13 : 20;
    buildRows(false);
    sizeBoard();
    markCurrent();
    nowDest = makeFlaps($('now-dest'), destCells);
    setFlaps(nowDest, fit(split(designs[current]).dest, destCells), { animate: false });
  });

  /* ---------------- Now boarding ---------------- */
  const nowNo = makeFlaps($('now-no'), 2);
  let nowDest = makeFlaps($('now-dest'), destCells);
  const screen = $('screen');
  const screenPoster = $('screen-poster');
  const screenVideo = $('screen-video');
  const nextEl = $('next');
  const nextFill = $('next-fill');
  const holdBtn = $('hold');
  let current = 0;
  let held = reduceMotion;
  // The automatic rotation skips designs marked cycle: false in the manifest
  function nextInCycle(i) {
    for (let k = 1; k <= total; k++) {
      const j = (i + k) % total;
      if (designs[j].cycle !== false) return j;
    }
    return (i + 1) % total;
  }
  let hovering = false;
  let elapsed = 0;
  let last = performance.now();

  function markCurrent() {
    rowRefs.forEach((r, i) => r.setAttribute('aria-current', i === current ? 'true' : 'false'));
  }

  function keepRowInView(row) {
    if (getComputedStyle(rowsEl).overflowY !== 'auto') return;
    const top = row.offsetTop - rowsEl.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < rowsEl.scrollTop + 8) rowsEl.scrollTo({ top: top - 8, behavior: reduceMotion ? 'auto' : 'smooth' });
    else if (bottom > rowsEl.scrollTop + rowsEl.clientHeight - 8) {
      rowsEl.scrollTo({ top: bottom - rowsEl.clientHeight + 8, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  let loadTimer;
  function boardDesign(i, opts) {
    const manual = opts && opts.manual;
    current = (i + total) % total;
    const d = designs[current];
    const { dest, via } = split(d);
    setFlaps(nowNo, pad(current + 1));
    setFlaps(nowDest, fit(dest, destCells));
    $('now-name').textContent = d.title;
    $('now-via').textContent = (via ? via + '. ' : '') + d.description;
    $('newtab-btn').href = urlFor(d);
    $('next-name').textContent = split(designs[nextInCycle(current)]).dest;
    markCurrent();
    keepRowInView(rowRefs[current]);

    const curtain = $('screen-curtain');
    paintWait(curtain, d);
    curtain.querySelector('.wait-name').textContent = dest;
    screen.classList.add('loading');
    clearTimeout(loadTimer);
    loadTimer = setTimeout(() => {
      screenVideo.classList.remove('playing');
      screenPoster.src = posterFor(d);
      if (!reduceMotion) {
        screenVideo.src = clipFor(d, 'lg');
        playScreen();
      }
      // Lift the curtain even if the poster is slow to arrive
      loadTimer = setTimeout(() => screen.classList.remove('loading'), 2200);
    }, reduceMotion ? 0 : 160);

    elapsed = 0;
    if (manual) {
      setHeld(true);
      $('now-live').textContent = 'Now boarding: ' + d.title;
      // On stacked layouts the screen sits above the board: bring it back into view
      if (getComputedStyle(rowsEl).overflowY !== 'auto') {
        platform.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
  }
  screenPoster.addEventListener('load', () => screen.classList.remove('loading'));
  screenPoster.addEventListener('error', () => screen.classList.remove('loading'));
  screenVideo.addEventListener('playing', () => {
    screenVideo.classList.add('playing');
    screen.classList.remove('loading');
  });
  // Play the big screen only while it can be seen
  function playScreen() {
    if (reduceMotion || !screenVideo.getAttribute('src')) return;
    if (platformVisible && !document.hidden && viewer.hidden) screenVideo.play().catch(() => {});
    else screenVideo.pause();
  }

  function setHeld(v) {
    held = v;
    holdBtn.setAttribute('aria-pressed', String(v));
    $('hold-label').textContent = v ? 'Resume' : 'Hold';
    nextEl.classList.toggle('held', v);
  }
  holdBtn.addEventListener('click', () => { setHeld(!held); last = performance.now(); });

  const platform = $('platform');
  let platformVisible = true;
  // Only rotate departures while the screen is actually on view
  new IntersectionObserver((entries) => {
    platformVisible = entries[0].isIntersecting;
    playScreen();
  }, { threshold: 0.25 }).observe(platform);
  [platform, board].forEach((el) => {
    el.addEventListener('pointerenter', () => { hovering = true; });
    el.addEventListener('pointerleave', () => { hovering = false; last = performance.now(); });
  });

  function loop(now) {
    const dt = Math.min(now - last, 100);
    last = now;
    const paused = held || hovering || !platformVisible || document.hidden || !viewer.hidden;
    if (!paused) {
      elapsed += dt;
      if (elapsed >= DWELL) boardDesign(nextInCycle(current));
    }
    nextFill.style.transform = 'scaleX(' + Math.min(elapsed / DWELL, 1).toFixed(4) + ')';
    requestAnimationFrame(loop);
  }

  screen.addEventListener('click', () => openViewer(designs[current], screen));
  $('board-btn').addEventListener('click', (e) => openViewer(designs[current], e.currentTarget));

  /* ---------------- All platforms: preview monitor wall ---------------- */
  const monitors = $('monitors');
  // Load a monitor's poster as it nears the viewport
  const loadObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const img = e.target.querySelector('img');
      img.src = img.dataset.src;
      loadObserver.unobserve(e.target);
    });
  }, { rootMargin: '400px 0px' });
  // Play a monitor's recording only while it is on screen; fetch it the first time it is
  const playObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target.querySelector('video');
      v.dataset.visible = e.isIntersecting ? '1' : '';
      if (e.isIntersecting) {
        if (!v.getAttribute('src')) v.src = v.dataset.src;
        if (!document.hidden && viewer.hidden) v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.2 });

  designs.forEach((d, i) => {
    const li = document.createElement('li');
    li.className = 'monitor';
    li.innerHTML =
      '<button class="monitor-btn" type="button">' +
        '<span class="monitor-bezel"><span class="monitor-glass">' +
          '<span class="wait" aria-hidden="true"><span class="wait-name"></span></span>' +
          '<img alt="" decoding="async">' +
          '<video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>' +
        '</span></span>' +
        '<span class="monitor-label"><span class="flaps" aria-hidden="true"></span>' +
        '<span class="monitor-name"></span><span class="monitor-type"></span></span>' +
      '</button>' +
      '<p class="monitor-desc"></p>';
    const btn = li.querySelector('.monitor-btn');
    const img = li.querySelector('img');
    img.dataset.src = posterFor(d);
    img.addEventListener('load', () => img.classList.add('on'));
    const video = li.querySelector('video');
    video.muted = true;
    video.dataset.src = clipFor(d, 'sm');
    video.addEventListener('playing', () => video.classList.add('playing'));
    setFlaps(makeFlaps(li.querySelector('.flaps'), 2), pad(i + 1), { animate: false });
    li.querySelector('.monitor-name').textContent = d.title;
    const wait = li.querySelector('.wait');
    paintWait(wait, d);
    wait.querySelector('.wait-name').textContent = split(d).dest;
    li.querySelector('.monitor-type').textContent = d.type;
    li.querySelector('.monitor-desc').textContent = d.description;
    btn.setAttribute('aria-label', 'Open ' + d.title + ' in full view');
    btn.addEventListener('click', () => openViewer(d, btn));
    monitors.appendChild(li);
    const glass = li.querySelector('.monitor-glass');
    loadObserver.observe(glass);
    if (!reduceMotion) playObserver.observe(glass);
  });

  // Pause the monitor recordings while the tab is in the background or the viewer covers them
  function syncMonitors() {
    monitors.querySelectorAll('video').forEach((v) => {
      if (document.hidden || !viewer.hidden || !v.dataset.visible) v.pause();
      else if (v.getAttribute('src')) v.play().catch(() => {});
    });
  }
  document.addEventListener('visibilitychange', () => { playScreen(); syncMonitors(); });

  /* ---------------- Full-screen viewer ---------------- */
  const viewer = $('viewer');
  const vFrame = $('viewer-frame');
  const vNo = makeFlaps($('viewer-no'), 2);
  const deviceButtons = viewer.querySelectorAll('#devices button');
  let viewing = null;
  let returnFocus = null;

  function setDevice(width) {
    vFrame.style.width = width;
    deviceButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.width === width)));
  }
  function openViewer(d, opener) {
    if (opener) returnFocus = opener;
    viewing = d;
    const idx = designs.indexOf(d);
    vFrame.src = urlFor(d);
    setDevice(vFrame.style.width || '100%');
    setFlaps(vNo, pad(idx + 1));
    $('viewer-title').textContent = d.title;
    $('viewer-type').textContent = d.type;
    $('viewer-open').href = urlFor(d);
    if (viewer.hidden) {
      viewer.hidden = false;
      document.body.classList.add('viewing');
      document.body.style.overflow = 'hidden';
      $('viewer-close').focus();
      playScreen();
      syncMonitors();
    }
    history.replaceState(null, '', '#' + d.folder);
  }
  function closeViewer() {
    viewer.hidden = true;
    viewing = null;
    vFrame.src = 'about:blank';
    document.body.classList.remove('viewing');
    document.body.style.overflow = '';
    history.replaceState(null, '', location.pathname + location.search);
    if (returnFocus) returnFocus.focus();
    last = performance.now();
    playScreen();
    syncMonitors();
  }
  function step(dir) {
    const i = designs.indexOf(viewing);
    openViewer(designs[(i + dir + total) % total]);
  }
  // Escape still closes the viewer after a click moves focus into the design
  vFrame.addEventListener('load', () => {
    try {
      vFrame.contentWindow.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeViewer();
      });
    } catch (err) { /* cross-origin: nothing to attach */ }
  });
  window.addEventListener('hashchange', () => {
    const d = designs.find((x) => x.folder === decodeURIComponent(location.hash.slice(1)));
    if (d && d !== viewing) openViewer(d);
  });
  $('viewer-close').addEventListener('click', closeViewer);
  $('viewer-prev').addEventListener('click', () => step(-1));
  $('viewer-next').addEventListener('click', () => step(1));
  deviceButtons.forEach((b) => b.addEventListener('click', () => setDevice(b.dataset.width)));

  /* ---------------- Recreate prompt ---------------- */
  const promptModal = $('prompt-modal');
  const promptText = $('prompt-text');
  const promptCopied = $('prompt-copied');
  function openPrompt() {
    if (!viewing) return;
    promptText.value = viewing.prompt || 'No recreate prompt is available for this design yet.';
    promptCopied.textContent = '';
    promptModal.hidden = false;
    $('prompt-copy').focus();
  }
  function closePrompt() {
    promptModal.hidden = true;
    $('viewer-prompt').focus();
  }
  $('viewer-prompt').addEventListener('click', openPrompt);
  $('prompt-close').addEventListener('click', closePrompt);
  promptModal.addEventListener('click', (e) => { if (e.target === promptModal) closePrompt(); });
  $('prompt-copy').addEventListener('click', () => {
    const done = () => { promptCopied.textContent = 'Copied to clipboard'; };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(promptText.value).then(done, () => {
        promptText.select();
        promptCopied.textContent = 'Selected: press Cmd or Ctrl + C to copy';
      });
    } else {
      promptText.select();
      promptCopied.textContent = 'Selected: press Cmd or Ctrl + C to copy';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!promptModal.hidden) {
      if (e.key === 'Escape') closePrompt();
      else if (e.key === 'Tab') {
        const f = [...promptModal.querySelectorAll('button, textarea')];
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
      return;
    }
    if (!viewer.hidden) {
      if (e.key === 'Escape') closeViewer();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    }
  });

  /* ---------------- Start ---------------- */
  buildRows(true);
  sizeBoard();
  setHeld(held);
  boardDesign(0);
  requestAnimationFrame((t) => { last = t; loop(t); });

  const initial = designs.find((d) => d.folder === decodeURIComponent(location.hash.slice(1)));
  if (initial) openViewer(initial);
})();
