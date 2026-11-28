(function () {
  const designs = window.DESIGNS || [];
  const $ = (id) => document.getElementById(id);
  const grid = $('grid');
  const filters = $('filters');
  const search = $('search');
  const empty = $('empty');
  const viewer = $('viewer');
  const frame = $('viewer-frame');
  const urlFor = (d) => 'designs/' + d.folder + '/index.html';

  const types = ['All', ...new Set(designs.map((d) => d.type))];
  const countOf = (t) => (t === 'All' ? designs.length : designs.filter((d) => d.type === t).length);
  let activeType = 'All';
  let current = null;
  let visible = designs;

  $('header-count').textContent = designs.length + ' designs';
  $('stats').innerHTML = types
    .map((t) => '<div class="stat"><strong>' + countOf(t) + '</strong><span>' + (t === 'All' ? 'Total designs' : t) + '</span></div>')
    .join('');

  const header = $('site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scale each 1280px-wide preview to fit its card
  const ro = new ResizeObserver((entries) => {
    entries.forEach((e) => {
      const f = e.target.querySelector('iframe');
      if (f) f.style.transform = 'scale(' + e.contentRect.width / 1280 + ')';
    });
  });

  function renderFilters() {
    filters.innerHTML = '';
    types.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = t === activeType ? 'active' : '';
      b.innerHTML = t + ' <small>' + countOf(t) + '</small>';
      b.addEventListener('click', () => { activeType = t; renderFilters(); renderGrid(); });
      filters.appendChild(b);
    });
  }

  function renderGrid() {
    const q = search.value.trim().toLowerCase();
    visible = designs.filter((d) =>
      (activeType === 'All' || d.type === activeType) &&
      (!q || (d.title + ' ' + d.description + ' ' + d.type).toLowerCase().includes(q))
    );
    grid.querySelectorAll('.thumb').forEach((t) => ro.unobserve(t));
    grid.innerHTML = '';
    empty.hidden = visible.length > 0;
    visible.forEach((d, i) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.tabIndex = 0;
      card.style.setProperty('--i', i);
      card.innerHTML =
        '<div class="thumb"><iframe loading="lazy" scrolling="no" tabindex="-1" title="" aria-hidden="true"></iframe><span class="view-chip">View design &rarr;</span></div>' +
        '<div class="card-body"><div class="card-top"><span class="index"></span><span class="tag"></span></div><h2></h2><p></p></div>';
      card.querySelector('iframe').src = urlFor(d);
      card.querySelector('.index').textContent = 'No. ' + String(designs.indexOf(d) + 1).padStart(2, '0');
      const tag = card.querySelector('.tag');
      tag.textContent = d.type;
      tag.dataset.type = d.type;
      card.querySelector('h2').textContent = d.title;
      card.querySelector('p').textContent = d.description;
      const open = () => openViewer(d);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
      grid.appendChild(card);
      ro.observe(card.querySelector('.thumb'));
    });
  }

  const deviceButtons = document.querySelectorAll('#devices button');
  function setDevice(width) {
    frame.style.width = width;
    deviceButtons.forEach((b) => b.classList.toggle('on', b.dataset.width === width));
  }

  function openViewer(d) {
    current = d;
    frame.src = urlFor(d);
    setDevice('100%');
    $('viewer-title').textContent = d.title;
    const tag = $('viewer-type');
    tag.textContent = d.type;
    tag.dataset.type = d.type;
    $('viewer-open').href = urlFor(d);
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
    history.replaceState(null, '', '#' + d.folder);
  }

  const promptModal = $('prompt-modal');
  const promptText = $('prompt-text');
  const promptCopied = $('prompt-copied');
  function openPrompt() {
    if (!current) return;
    promptText.value = current.prompt || 'No recreation prompt is available for this design yet.';
    promptCopied.hidden = true;
    promptModal.hidden = false;
  }
  function closePrompt() {
    promptModal.hidden = true;
  }
  $('viewer-prompt').addEventListener('click', openPrompt);
  $('prompt-close').addEventListener('click', closePrompt);
  promptModal.addEventListener('click', (e) => { if (e.target === promptModal) closePrompt(); });
  $('prompt-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(promptText.value).then(() => {
      promptCopied.hidden = false;
    });
  });

  function closeViewer() {
    viewer.hidden = true;
    current = null;
    frame.src = 'about:blank';
    document.body.style.overflow = '';
    history.replaceState(null, '', location.pathname);
  }

  function step(dir) {
    const list = visible.length ? visible : designs;
    const i = list.indexOf(current);
    openViewer(list[(i + dir + list.length) % list.length]);
  }

  $('viewer-close').addEventListener('click', closeViewer);
  $('viewer-prev').addEventListener('click', () => step(-1));
  $('viewer-next').addEventListener('click', () => step(1));
  deviceButtons.forEach((b) => b.addEventListener('click', () => setDevice(b.dataset.width)));
  search.addEventListener('input', renderGrid);

  document.addEventListener('keydown', (e) => {
    if (!promptModal.hidden) {
      if (e.key === 'Escape') closePrompt();
    } else if (!viewer.hidden) {
      if (e.key === 'Escape') closeViewer();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    } else if (e.key === '/' && document.activeElement !== search) {
      e.preventDefault();
      search.focus();
    }
  });

  renderFilters();
  renderGrid();

  const initial = designs.find((d) => d.folder === location.hash.slice(1));
  if (initial) openViewer(initial);
})();
