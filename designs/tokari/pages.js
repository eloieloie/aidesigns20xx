(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ic = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
  const money = (n, d = 0) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const compact = (n) => (n >= 1e9 ? (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'k' : String(Math.round(n)));
  const int = (n) => Math.round(n).toLocaleString('en-US');
  const ms = (v) => (v >= 1000 ? (v / 1000).toFixed(1) + 's' : Math.round(v) + 'ms');
  const pct = (v) => Math.round(v * 100) + '%';
  const lcg = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const GRAD = ['linear-gradient(135deg,#8a5a44,#3a2418)', 'linear-gradient(135deg,#d9c3a8,#a58b6a)', 'linear-gradient(135deg,#a9d0cf,#5f9ea0)', 'linear-gradient(135deg,#b7a5d6,#6c5a98)', 'linear-gradient(135deg,#e8b4a0,#b5654a)', 'linear-gradient(135deg,#9bbf8a,#4f7a40)'];
  const avatar = (name) => {
    const h = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
    return `<span class="av" style="background:${GRAD[h % GRAD.length]};color:#fff">${esc(name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase())}</span>`;
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- data ---------- */
  const MODELS = [
    { n: 'Kestrel 3.7', v: 'Aviary', tag: 'Large', inp: 3, out: 15, ctx: '200k', speed: 78, q: 92, month: 3663, share: .15, lat: 1100, hit: .58 },
    { n: 'Kestrel Lite', v: 'Aviary', tag: 'Fast', inp: .8, out: 4, ctx: '200k', speed: 164, q: 81, month: 1454, share: .27, lat: 560, hit: .73 },
    { n: 'Atlas 4.1', v: 'Meridian', tag: 'Large', inp: 2, out: 8, ctx: '128k', speed: 96, q: 90, month: 2021, share: .18, lat: 880, hit: .65 },
    { n: 'Atlas mini', v: 'Meridian', tag: 'Fast', inp: .4, out: 1.6, ctx: '128k', speed: 182, q: 78, month: 347, share: .17, lat: 500, hit: .61 },
    { n: 'Ion r2', v: 'Meridian', tag: 'Reasoning', inp: 1.5, out: 6, ctx: '128k', speed: 64, q: 86, month: 712, share: .09, lat: 1300, hit: .52 },
    { n: 'Wren 2 70B', v: 'Fernlight', tag: 'Open', inp: .35, out: .4, ctx: '64k', speed: 120, q: 72, month: 182, share: .13, lat: 740, hit: .69 },
  ];
  const AGENTS = [
    { id: 'copilot', n: 'Support Copilot', d: 'Drafts first replies on every ticket', st: 'live', chain: ['Kestrel Lite', 'Kestrel 3.7'], month: 4106, today: 102, runs: 11008, ok: 98.0, owner: 'Sana Qureshi' },
    { id: 'sql', n: 'SQL & BI Analyst', d: 'Answers data questions in plain words', st: 'live', chain: ['Atlas 4.1', 'Ion r2'], month: 1285, today: 33, runs: 7419, ok: 98.0, owner: 'Lucía Ferreyra' },
    { id: 'router', n: 'Workflow Router', d: 'Sends each request to the right team', st: 'live', chain: ['Atlas mini'], month: 232, today: 7, runs: 3794, ok: 97.8, owner: 'Kenji Ota' },
    { id: 'docs', n: 'Docs Search', d: 'Finds and quotes the help centre', st: 'live', chain: ['Wren 2 70B'], month: 604, today: 17, runs: 5210, ok: 99.1, owner: 'Hye-jin Seo' },
    { id: 'invoice', n: 'Invoice Extractor', d: 'Reads supplier PDFs into rows', st: 'live', chain: ['Atlas mini', 'Atlas 4.1'], month: 412, today: 8, runs: 1360, ok: 96.4, owner: 'Lena Vogt' },
    { id: 'review', n: 'Code Review Bot', d: 'Comments on pull requests before humans do', st: 'live', chain: ['Ion r2'], month: 676, today: 21, runs: 842, ok: 97.2, owner: 'Theo Marchetti' },
    { id: 'outreach', n: 'Outreach Drafter', d: 'Writes first-touch emails for sales', st: 'paused', chain: ['Kestrel Lite'], month: 288, today: 0, runs: 0, ok: 95.0, owner: 'Rafael Duarte' },
    { id: 'triage', n: 'Ticket Triage', d: 'Labels and routes incoming tickets', st: 'live', chain: ['Atlas mini'], month: 162, today: 11, runs: 2480, ok: 98.6, owner: 'Sana Qureshi' },
    { id: 'forecast', n: 'Forecast Writer', d: 'Drafts the weekly demand forecast', st: 'failing', chain: ['Atlas 4.1'], month: 614, today: 16, runs: 612, ok: 71.0, owner: 'Lucía Ferreyra' },
  ];
  const mdl = (n) => MODELS.find((m) => m.n === n);

  const S = {
    use: { span: '7d', metric: 'tokens', model: 'all' },
    agentFilter: 'all',
    modelFilter: 'All',
    hist: 'all',
    balance: 10750.16, auto: true, rule: { under: 2500, add: 10000 }, budget: 11000,
    cacheSpan: '30d',
    keyFilter: { project: 'all', status: 'active' },
    teamFilter: 'All',
    settingsCalm: false,
    logQuery: '',
    history: [
      { when: 'Today, 2:00 PM', desc: 'Usage so far today', method: '—', amt: -214.6, type: 'usage' },
      { when: 'Yesterday, 11:59 PM', desc: 'Usage', method: '—', amt: -402.5, type: 'usage' },
      { when: 'Nov 24, 11:59 PM', desc: 'Usage', method: '—', amt: -372.46, type: 'usage' },
      { when: 'Nov 23, 11:59 PM', desc: 'Usage', method: '—', amt: -396.81, type: 'usage' },
      { when: 'Nov 22, 11:59 PM', desc: 'Usage', method: '—', amt: -169.44, type: 'usage' },
      { when: 'Nov 21, 11:59 PM', desc: 'Usage', method: '—', amt: -171.3, type: 'usage' },
      { when: 'Nov 20, 11:59 PM', desc: 'Usage', method: '—', amt: -389.12, type: 'usage' },
      { when: 'Nov 9, 10:30 AM', desc: 'Referral credit', method: 'Credit', amt: 240, type: 'credit' },
      { when: 'Oct 17, 9:12 AM', desc: 'Top-up', method: 'Visa •• 7731', amt: 15000, type: 'topup' },
    ],
    cards: [
      { brand: 'Visa', last: '7731', exp: '08/28', def: true },
      { brand: 'Mastercard', last: '0412', exp: '03/27', def: false },
    ],
    keys: [
      { name: 'support-prod', pre: '8Hq2', project: 'Customer support', scopes: ['completions', 'embeddings'], last: '1 min ago', by: 'Sana', limit: '3,000 rpm', spend: 2799, on: true },
      { name: 'analytics-warehouse', pre: 'c4Ve', project: 'Analytics', scopes: ['completions'], last: '5 min ago', by: 'Lucía', limit: '1,200 rpm', spend: 2188, on: true },
      { name: 'help-center-search', pre: 'Qa9s', project: 'Customer support', scopes: ['completions', 'embeddings'], last: '2 min ago', by: 'Hye-jin', limit: '900 rpm', spend: 1555, on: true },
      { name: 'internal-bots', pre: 'Yp0r', project: 'Internal tools', scopes: ['completions', 'files'], last: 'just now', by: 'Kenji', limit: '2,400 rpm', spend: 699, on: true },
      { name: 'ci-review', pre: '2mLt', project: 'Internal tools', scopes: ['completions'], last: '38 min ago', by: 'Theo', limit: '600 rpm', spend: 699, on: true },
      { name: 'sales-outreach', pre: 'Wd7n', project: 'Sales', scopes: ['completions'], last: 'Tue, 5:04 PM', by: 'Rafael', limit: '300 rpm', spend: 439, on: true },
      { name: 'legacy-export', pre: 'Zk3b', project: 'Analytics', scopes: ['completions'], last: 'Oct 9', by: 'Lucía', limit: '600 rpm', spend: 0, on: false },
    ],
    team: [
      { n: 'Amara Osei', t: 'Platform lead', p: 'All projects', r: 'Owner', seen: '6 min ago', you: true },
      { n: 'Rafael Duarte', t: 'Engineering manager', p: 'Customer support, Internal tools, Sales', r: 'Admin', seen: '44 min ago' },
      { n: 'Lena Vogt', t: 'Finance operations', p: 'Internal tools', r: 'Admin', seen: '3 h ago' },
      { n: 'Sana Qureshi', t: 'Support operations', p: 'Customer support', r: 'Admin', seen: '24 min ago' },
      { n: 'Kenji Ota', t: 'ML infrastructure', p: 'Internal tools, Customer support', r: 'Admin', seen: '35 min ago' },
      { n: 'Lucía Ferreyra', t: 'Data scientist', p: 'Analytics', r: 'Developer', seen: '2 h ago' },
      { n: 'Hye-jin Seo', t: 'Backend engineer', p: 'Customer support', r: 'Developer', seen: 'Yesterday' },
      { n: 'Theo Marchetti', t: 'Platform engineer', p: 'Internal tools', r: 'Developer', seen: '38 min ago' },
      { n: 'Priya Nair', t: 'Analytics engineer', p: 'Analytics', r: 'Developer', seen: '1 h ago' },
      { n: 'Mateus Lima', t: 'Sales engineer', p: 'Sales', r: 'Developer', seen: 'Tue' },
      { n: 'Ingrid Solberg', t: 'Backend engineer', p: 'Internal tools', r: 'Developer', seen: '5 h ago' },
      { n: 'Yusuf Demir', t: 'Support engineer', p: 'Customer support', r: 'Developer', seen: '12 min ago' },
      { n: 'Nora Haddad', t: 'Head of support', p: 'Customer support', r: 'Viewer', seen: '2 days ago' },
      { n: 'Tomás Ibarra', t: 'Sales lead', p: 'Sales', r: 'Viewer', seen: 'Mon' },
    ],
    policies: [
      { n: 'Personal data redaction', where: 'Input', d: 'Emails, phone numbers, IBANs and card numbers are masked before a model sees them', mode: 'Redact', on: true, count: 1284 },
      { n: 'Prompt injection shield', where: 'Input', d: 'Stops instructions hidden in pasted text or documents', mode: 'Block', on: true, count: 37 },
      { n: 'Secrets in replies', where: 'Output', d: 'API keys, passwords and tokens never leave in an answer', mode: 'Block', on: true, count: 9 },
      { n: 'Off-topic replies', where: 'Output', d: 'Support answers stay about Quarry products', mode: 'Flag', on: true, count: 112 },
      { n: 'Toxic language', where: 'Output', d: 'Rude or abusive wording is caught before it reaches a customer', mode: 'Block', on: true, count: 36 },
      { n: 'Spend ceiling per key', where: 'Input', d: 'A key that passes its daily limit is paused until the next day', mode: 'Block', on: true, count: 0 },
      { n: 'Rate limits', where: 'Input', d: 'Smooths bursts per key so one script cannot starve the others', mode: 'Flag', on: false, count: 0 },
    ],
    incidents: [
      { id: 'inc_204', title: 'Card number found in a prompt', policy: 'Personal data redaction', agent: 'Support Copilot', req: 'req_59f1c2', when: '12 min ago', action: 'Redacted' },
      { id: 'inc_203', title: 'Hidden instruction in a pasted PDF', policy: 'Prompt injection shield', agent: 'Invoice Extractor', req: 'req_59d8a0', when: '1 h ago', action: 'Blocked' },
      { id: 'inc_202', title: 'Reply drifted to an unrelated topic', policy: 'Off-topic replies', agent: 'Docs Search', req: 'req_59a377', when: '3 h ago', action: 'Flagged' },
    ],
    prefixes: [
      { n: 'warehouse-schema-v9', a: 'SQL & BI Analyst', size: '41.0k', ttl: '1 h', hit: .81, saved: 402, on: true },
      { n: 'help-centre-index', a: 'Docs Search', size: '62.4k', ttl: '1 h', hit: .74, saved: 204, on: true },
      { n: 'support-playbook-v14', a: 'Support Copilot', size: '18.2k', ttl: '1 h', hit: .69, saved: 151, on: true },
      { n: 'routing-rules-v3', a: 'Workflow Router', size: '3.1k', ttl: '5 min', hit: .52, saved: 43, on: true },
      { n: 'supplier-schema-v2', a: 'Invoice Extractor', size: '5.6k', ttl: '5 min', hit: .47, saved: 20, on: true },
      { n: 'label-taxonomy-v6', a: 'Ticket Triage', size: '4.4k', ttl: '5 min', hit: .58, saved: 17, on: true },
      { n: 'repo-style-guide', a: 'Code Review Bot', size: '12.8k', ttl: '5 min', hit: .39, saved: 15, on: true },
    ],
    routes: [
      { n: 'Short questions → Atlas mini', d: 'Prompts under 800 tokens skip the larger models.', share: '31%', on: true },
      { n: 'Support tickets → Kestrel Lite', d: 'Falls back to Kestrel 3.7 when the reply needs a second pass.', share: '27%', on: true },
      { n: 'SQL and analytics → Atlas 4.1', d: 'Falls back to Ion r2 for multi-step questions.', share: '18%', on: true },
      { n: 'Private documents → Wren 2 70B', d: 'Anything tagged confidential stays on the open-weights model.', share: '13%', on: true },
    ],
    notif: [
      { n: 'An agent starts failing', d: 'When more than 10% of an agent’s runs fail in an hour.', on: true },
      { n: 'Guardrail incidents', d: 'A summary each time something needs a review.', on: true },
      { n: 'Wallet runs low', d: 'When the balance drops under the auto-refill threshold.', on: true },
      { n: 'Budget reaches 80%', d: 'Once per month, per project.', on: true },
      { n: 'Weekly digest', d: 'Spend, savings and the busiest agents, every Monday.', on: false },
    ],
  };

  /* ---------- helpers ---------- */
  const head = (title, sub, actions = '') => `<header class="hello"><div><h1>${title}</h1><p>${sub}</p></div><div class="hello__act">${actions}</div></header>`;
  const tabs = (base, cur, items) => `<div class="seg" role="tablist" aria-label="Sections">${items.map(([k, l, n]) => `<a role="tab" href="#/${base}/${k}"${cur === k ? ' aria-current="page" aria-selected="true"' : ''}>${l}${n != null ? `<em>${n}</em>` : ''}</a>`).join('')}</div>`;
  const pick = (tab, items) => (items.some((i) => i[0] === tab) ? tab : items[0][0]);
  const segBtns = (path, items, cur, counts) => `<div class="seg" role="group">${items.map((it) => { const [v, l] = Array.isArray(it) ? it : [it, it]; return `<button type="button" data-s="${path}" data-v="${esc(v)}" aria-pressed="${cur === v}">${esc(l)}${counts && counts[v] != null ? `<em>${counts[v]}</em>` : ''}</button>`; }).join('')}</div>`;
  const select = (path, items, cur, label) => `<select class="sel" data-s="${path}" aria-label="${label}">${items.map((it) => { const [v, l] = Array.isArray(it) ? it : [it, it]; return `<option value="${esc(v)}"${cur === v ? ' selected' : ''}>${esc(l)}</option>`; }).join('')}</select>`;
  const sw = (attrs, on, label) => `<label class="sw"><input type="checkbox" role="switch" ${attrs}${on ? ' checked' : ''} aria-label="${esc(label)}"><i aria-hidden="true"></i></label>`;
  const niceMax = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v || 1))); for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v * 1.02) return m * p; return 10 * p; };
  const meter = (v, cls = '') => `<span class="meter__t"><i class="${cls}" style="width:${Math.max(2, Math.min(100, v))}%"></i></span>`;
  const dlCard = (inner, cls = '') => `<section class="card ${cls}">${inner}</section>`;
  const cardHead = (t, p, right = '') => `<div class="head"><div><h2>${t}</h2>${p ? `<p>${p}</p>` : ''}</div>${right}</div>`;
  const table = (cols, rows, cls = '') => `<div class="tbl-wrap"><table class="tbl ${cls}"><thead><tr>${cols.map(([l, c]) => `<th class="${c || ''}">${l}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;

  function stack(buckets, series, fmtAxis, opts = {}) {
    const tot = (b) => series.reduce((a, s) => a + b[s.k], 0);
    const max = opts.max || niceMax(Math.max(...buckets.map(tot)));
    const axis = [1, .75, .5, .25, 0].map((f) => `<span>${fmtAxis(max * f)}</span>`).join('');
    const every = Math.ceil(buckets.length / 8);
    const cols = buckets.map((b, i) => {
      const t = tot(b);
      const tip = `<div class="chart__tip"><small>${esc(b.name)}</small>${series.map((s) => `<span><i class="${s.c}"></i>${s.l}<b>${s.f(b[s.k])}</b></span>`).join('')}</div>`;
      return `<div class="chart__col"><div class="chart__area"><div class="chart__bar" style="--i:${i};height:${(t / max) * 100}%">${series.map((s) => `<i class="${s.c}" style="flex:${b[s.k]}"></i>`).join('')}</div></div><span class="chart__lab">${i % every === 0 ? esc(b.label) : ''}</span>${tip}</div>`;
    }).join('');
    return `<div class="chart" role="img" aria-label="${esc(opts.label || 'Chart')}"><div class="chart__axis">${axis}</div><div class="chart__plot"><div class="chart__grid"></div><div class="chart__cols">${cols}</div></div></div>`;
  }

  /* ---------- toast, dialog ---------- */
  let toastTimer;
  function toast(m) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = m; t.hidden = false; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }
  function dialog(html, onSubmit) {
    const d = document.createElement('dialog');
    d.innerHTML = `<form method="dialog" class="dlg">${html}</form>`;
    document.body.appendChild(d);
    d.addEventListener('close', () => d.remove());
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    $('form', d).addEventListener('submit', (e) => {
      const sub = e.submitter;
      if (sub && sub.value === 'cancel') return;
      if (onSubmit && onSubmit(d, new FormData(e.target)) === false) e.preventDefault();
    });
    d.showModal();
    const first = $('input,select,textarea', d); if (first) first.focus();
    return d;
  }
  const dlgBtns = (ok) => `<div class="dlg__act"><button class="btn" value="cancel" formnovalidate>Cancel</button><button class="btn btn--dark" value="ok">${ok}</button></div>`;

  function syncChrome() {
    const days = Math.max(1, Math.round(S.balance / 307));
    const amt = $('.mini-wallet__amt'); if (amt) amt.textContent = money(Math.round(S.balance));
    const note = $('.mini-wallet__note'); if (note) note.textContent = `Lasts ~${days} days at this pace`;
    const row = $('.mini-wallet__row span:last-child'); if (row) row.textContent = S.auto ? 'Auto-refill on' : 'Auto-refill off';
    const ow = $('.ov-wallet__amt'); if (ow) { ow.dataset.count = S.balance; ow.textContent = money(S.balance, 2); }
    const open = S.incidents.length;
    const b = $('.nav a[data-route="guardrails"] .badge'); if (b) { b.textContent = open; b.hidden = !open; }
    const g = $('.guard span'); if (g) g.textContent = `${S.policies.filter((p) => p.on).length} on · ${open} to review`;
  }

  /* ---------- pages ---------- */
  const P = {};

  /* Usage */
  const SPANS = {
    '24h': { n: 8, tok: 190e6, req: 586e3, spend: 304, saved: 82, hit: .652, seed: 3, txt: 'last 24 hours', d: ['↑ 2.4%', '↓ 0.8%', '↑ 1.1%', '↑ 0.4%'], label: (i) => ['12a', '3a', '6a', '9a', '12p', '3p', '6p', '9p'][i], name: (i) => ['12 – 3 am', '3 – 6 am', '6 – 9 am', '9 am – 12 pm', '12 – 3 pm', '3 – 6 pm', '6 – 9 pm', '9 pm – 12 am'][i] },
    '7d': { n: 7, tok: 1.314e9, req: 4102270, spend: 2168, saved: 749, hit: .646, seed: 7, txt: 'last 7 days', w: [1.18, .69, .67, 1.22, 1.15, 1.2, .62], d: ['↓ 1.9%', '↓ 3.6%', '↓ 4.3%', '↑ 1.0%'], label: (i) => ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'][i], name: (i) => ['Fri, Nov 20', 'Sat, Nov 21', 'Sun, Nov 22', 'Mon, Nov 23', 'Tue, Nov 24', 'Wed, Nov 25', 'Thu, Nov 26 · so far'][i] },
    '30d': { n: 30, tok: 5.75e9, req: 17.6e6, spend: 9623, saved: 3225, hit: .632, seed: 21, txt: 'last 30 days', d: ['↓ 2.2%', '↓ 1.4%', '↓ 1.8%', '↑ 0.6%'], label: (i) => dayName(i, 30, 1), name: (i) => dayName(i, 30, 1, true) },
    '90d': { n: 13, tok: 16.4e9, req: 51.2e6, spend: 24960, saved: 9100, hit: .61, seed: 55, txt: 'last 90 days', d: ['↑ 6.1%', '↑ 4.8%', '↑ 5.2%', '↑ 1.9%'], label: (i) => dayName(i, 91, 7), name: (i) => 'Week of ' + dayName(i, 91, 7) },
  };
  function dayName(i, total, step) {
    const d = new Date(2026, 10, 26); d.setDate(d.getDate() - (total - 1) + i * step);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  function buckets(span, modelName) {
    const sp = SPANS[span], M = mdl(modelName);
    const r = lcg(sp.seed + (M ? M.speed : 0));
    const w = sp.w || Array.from({ length: sp.n }, () => .75 + r() * .5);
    const sum = w.reduce((a, b) => a + b, 0);
    const hit = M ? M.hit : sp.hit, sh = M ? M.share : 1, spF = M ? M.month / 8379 : 1;
    return w.map((x, i) => {
      const f = x / sum, T = sp.tok * sh * f, inp = T * .79;
      return { name: sp.name(i), label: sp.label(i), fresh: inp * (1 - hit), cached: inp * hit, out: T * .21, req: sp.req * sh * f, spend: sp.spend * spF * f, lat: (M ? M.lat : 900) * (.85 + r() * .3), hit: hit + (r() - .5) * .08 };
    });
  }
  P.usage = () => {
    const u = S.use, sp = SPANS[u.span], b = buckets(u.span, u.model), M = mdl(u.model);
    const sum = (k) => b.reduce((a, x) => a + x[k], 0);
    const fresh = sum('fresh'), cached = sum('cached'), out = sum('out'), tok = fresh + cached + out, req = sum('req'), spend = sum('spend');
    const hit = cached / (fresh + cached);
    const stat = (l, v, d) => `<div class="card stat"><span class="stat__l">${l}</span><span class="mid">${v}</span><span class="chip">${d} vs the period before</span></div>`;
    const series = u.metric === 'tokens' ? [{ k: 'fresh', c: 'sw-i', l: 'Input', f: compact }, { k: 'cached', c: 'sw-c', l: 'Cached', f: compact }, { k: 'out', c: 'sw-o', l: 'Output', f: compact }]
      : u.metric === 'requests' ? [{ k: 'req', c: 'sw-i', l: 'Requests', f: int }] : [{ k: 'lat', c: 'sw-i', l: 'Median reply', f: ms }];
    const title = { tokens: 'Tokens over time', requests: 'Requests over time', latency: 'Reply time over time' }[u.metric];
    const legend = u.metric === 'tokens'
      ? `<div class="legend2"><span><i class="dot sw-i"></i>Input <b>${compact(fresh + cached)}</b></span><span><i class="dot sw-c"></i>Cached <b>${compact(cached)}</b> <em>${pct(hit)}</em></span><span><i class="dot sw-o"></i>Output <b>${compact(out)}</b></span><span>Spend <b>${money(spend)}</b></span></div>` : '';
    const rows = b.map((x) => `<tr><td>${esc(x.name)}</td><td class="num">${compact(x.fresh)}</td><td class="num">${compact(x.cached)}</td><td class="num">${compact(x.out)}</td><td class="num">${int(x.req)}</td><td class="num">${money(x.spend)}</td></tr>`);
    return {
      title: 'Usage',
      html: `${head('Usage', `${int(req)} requests and ${compact(tok)} tokens · ${sp.txt}`, `<button class="btn" type="button" data-act="toast" data-m="CSV export started">${ic('download')}Export CSV</button>`)}
      <div class="toolbar">${segBtns('use.span', ['24h', '7d', '30d', '90d'], u.span)}${segBtns('use.metric', [['tokens', 'Tokens'], ['requests', 'Requests'], ['latency', 'Latency']], u.metric)}${select('use.model', [['all', 'All models'], ...MODELS.map((m) => m.n)], u.model, 'Model')}</div>
      <div class="stats">${stat('Requests', compact(req), sp.d[0])}${stat('Tokens', compact(tok), sp.d[1])}${stat('Spend', money(spend), sp.d[2])}${stat('Cache hit', (hit * 100).toFixed(1) + '%', sp.d[3])}</div>
      ${dlCard(`${cardHead(title, `${M ? M.n : 'All models'} · ${sp.txt}`)}${legend}${stack(b, series, u.metric === 'latency' ? ms : compact, { label: title })}`)}
      ${dlCard(`${cardHead('Values by period', 'Exact figures behind the chart')}${table([['Period'], ['Input', 'num'], ['Cached', 'num'], ['Output', 'num'], ['Requests', 'num'], ['Spend', 'num']], rows)}`)}`,
    };
  };

  /* Models */
  P.models = (tab) => {
    const T = [['catalog', 'Catalog'], ['compare', 'Compare'], ['routing', 'Routing']]; tab = pick(tab, T);
    let body = '';
    if (tab === 'catalog') {
      const f = S.modelFilter, list = MODELS.filter((m) => f === 'All' || m.tag === f);
      body = `<div class="toolbar">${segBtns('modelFilter', ['All', 'Large', 'Fast', 'Reasoning', 'Open'], f)}</div>
      <div class="mgrid">${list.map((m) => `<article class="card mcard"><div class="mcard__top"><div><h3>${m.n}</h3><small>${m.v}</small></div><span class="chip ${m.tag === 'Fast' ? 'chip--lime' : ''}">${m.tag}</span></div>
        <div class="facts"><div><span>Input</span><b>${money(m.inp, 2)}</b></div><div><span>Output</span><b>${money(m.out, 2)}</b></div><div><span>Context</span><b>${m.ctx}</b></div></div>
        <div class="meter"><div class="meter__r"><span>Speed</span>${meter((m.speed / 182) * 100, 'lime')}<b>${m.speed} tok/s</b></div><div class="meter__r"><span>Quality</span>${meter(m.q)}<b>${m.q}</b></div></div>
        <div class="cardfoot"><span>This month</span><b>${money(m.month)}</b></div></article>`).join('')}</div>`;
    } else if (tab === 'compare') {
      const rows = MODELS.map((m) => `<tr><td><b>${m.n}</b><small>${m.v}</small></td><td class="num">${money(m.inp, 2)}</td><td class="num">${money(m.out, 2)}</td><td class="num">${m.ctx}</td><td><div class="meter__r" style="grid-template-columns:1fr 64px">${meter((m.speed / 182) * 100, 'lime')}<b>${m.speed} tok/s</b></div></td><td><div class="meter__r" style="grid-template-columns:1fr 28px">${meter(m.q)}<b>${m.q}</b></div></td><td class="num">${ms(m.lat)}</td><td class="num">${money(m.month)}</td></tr>`);
      body = dlCard(`${cardHead('Reply times and price', 'Median reply, streamed speed and quality side by side')}${table([['Model'], ['Input / M', 'num'], ['Output / M', 'num'], ['Context', 'num'], ['Speed'], ['Quality'], ['Median reply', 'num'], ['This month', 'num']], rows)}`);
    } else {
      body = dlCard(`${cardHead('Routing rules', 'Checked top to bottom on every request')}${S.routes.map((r, i) => `<div class="row"><div class="row__t"><b>${r.n}</b><small>${r.d}</small></div><div class="row__r"><span class="n"><b>${r.share}</b>of tokens</span>${sw(`data-act="route" data-i="${i}"`, r.on, r.n)}</div></div>`).join('')}`);
    }
    return { title: 'Models', html: `${head('Models', `${MODELS.length} models from 3 vendors · ${S.routes.filter((r) => r.on).length} routing rules`, `<a class="btn" href="#/models/compare">Reply times</a>`)}<div class="toolbar">${tabs('models', tab, T)}</div>${body}` };
  };

  /* Agents */
  const stChip = (st) => `<span class="chip ${st === 'live' ? 'chip--good' : st === 'failing' ? 'chip--warn' : ''}">${st === 'live' ? 'Live' : st === 'failing' ? 'Failing' : 'Paused'}</span>`;
  P.agents = (tab) => {
    const T = [['fleet', 'Fleet'], ['runs', 'Runs'], ['owners', 'Owners']]; tab = pick(tab, T);
    const cnt = (s) => AGENTS.filter((a) => a.st === s).length;
    let body = '';
    if (tab === 'fleet') {
      const f = S.agentFilter, list = AGENTS.filter((a) => f === 'all' || a.st === f);
      body = `<div class="toolbar">${segBtns('agentFilter', [['all', 'All'], ['live', 'Live'], ['paused', 'Paused'], ['failing', 'Failing']], f, { all: AGENTS.length, live: cnt('live'), paused: cnt('paused'), failing: cnt('failing') })}</div>
      <div class="alist">${list.map((a) => `<article class="card acard ${a.st === 'failing' ? 'is-bad' : ''}" id="ag-${a.id}"><div class="acard__top"><span class="acard__ic">${ic('bot')}</span><div class="acard__t"><b>${a.n}</b><small>${a.st === 'failing' ? `<span class="fail">${Math.round(100 - a.ok)}% of runs failing</span> · ` : ''}${a.d}</small></div>${stChip(a.st)}</div>
        <div class="chips">${a.chain.map((m, i) => `<span class="tag${i === 0 ? ' tag--on' : ''}">${m}</span>`).join('')}</div>
        <div class="facts"><div><span>This month</span><b>${money(a.month)}</b></div><div><span>Runs today</span><b>${int(a.runs)}</b></div><div><span>Success</span><b>${a.ok.toFixed(1)}%</b></div></div>
        <div class="cardfoot"><span class="who">${avatar(a.owner)}<b>${a.owner}</b></span><button class="btn btn--sm" type="button" data-act="agent" data-id="${a.id}">${ic(a.st === 'paused' ? 'play' : 'pause')}${a.st === 'paused' ? 'Resume' : 'Pause'}</button></div></article>`).join('') || '<p class="empty">No agents match this filter.</p>'}</div>`;
    } else if (tab === 'runs') {
      const r = lcg(5), live = AGENTS.filter((a) => a.st !== 'paused'), trig = ['Webhook', 'Schedule', 'API', 'Ticket created'];
      const rows = Array.from({ length: 16 }, (_, i) => { const a = live[Math.floor(r() * live.length)], bad = a.st === 'failing' ? r() < .5 : r() < .03; return `<tr><td>${i === 0 ? 'just now' : i * 3 + ' min ago'}</td><td><b>${a.n}</b></td><td>${trig[Math.floor(r() * 4)]}</td><td class="num">${ms(600 + r() * 3600)}</td><td class="num">${compact(1000 + r() * 6000)}</td><td><span class="st ${bad ? 'is-bad' : ''}">${bad ? 'Failed' : 'Done'}</span></td></tr>`; });
      body = dlCard(`${cardHead('Recent runs', 'Newest first')}${table([['When'], ['Agent'], ['Trigger'], ['Duration', 'num'], ['Tokens', 'num'], ['Result']], rows)}`);
    } else {
      const owners = [...new Set(AGENTS.map((a) => a.owner))].map((o) => { const l = AGENTS.filter((a) => a.owner === o); return `<tr><td><span class="who">${avatar(o)}<b>${o}</b></span></td><td>${l.map((a) => a.n).join(', ')}</td><td class="num">${l.length}</td><td class="num">${money(l.reduce((a, x) => a + x.month, 0))}</td><td class="num">${(l.reduce((a, x) => a + x.ok, 0) / l.length).toFixed(1)}%</td></tr>`; });
      body = dlCard(`${cardHead('Owners', 'Who answers when an agent needs attention')}${table([['Owner'], ['Agents'], ['Count', 'num'], ['This month', 'num'], ['Avg success', 'num']], owners)}`);
    }
    const today = AGENTS.reduce((a, x) => a + x.today, 0);
    return { title: 'Agents', html: `${head('Agents', `${cnt('live')} live · ${cnt('failing')} failing · ${money(today)} spent by agents today`, `<button class="btn btn--dark" type="button" data-act="toast" data-m="Agent builder is not part of this demo">${ic('plus')}New agent</button>`)}<div class="toolbar">${tabs('agents', tab, T)}</div>${body}` };
  };

  /* Billing */
  P.billing = (tab) => {
    const topup = tab === 'topup'; if (topup) tab = 'wallet';
    const T = [['wallet', 'Wallet'], ['budgets', 'Budgets'], ['invoices', 'Invoices', 1], ['methods', 'Payment methods']]; tab = pick(tab, T);
    const days = Math.max(1, Math.round(S.balance / 307));
    let body = '';
    if (tab === 'wallet') {
      const f = S.hist, rows = S.history.filter((h) => f === 'all' || h.type === f).map((h) => `<tr><td>${h.when}</td><td>${h.desc}</td><td>${h.method}</td><td class="num ${h.amt > 0 ? 'pos' : ''}">${h.amt > 0 ? '+' : '−'}${money(Math.abs(h.amt), 2)}</td></tr>`);
      body = `<div class="card topup" id="topup" ${topup ? '' : 'hidden'}>${cardHead('Add funds', 'Charged to Visa •• 7731 and available at once')}<div class="toolbar" style="margin-top:14px"><div class="seg">${[1000, 5000, 10000].map((v) => `<button type="button" data-act="preset" data-v="${v}">${money(v)}</button>`).join('')}</div><input class="inp" id="topup-amt" type="number" min="10" step="10" value="5000" aria-label="Amount in dollars"><button class="btn btn--dark" type="button" data-act="addfunds">Add funds</button></div></div>
      <div class="two"><section class="ov-wallet" style="min-height:260px"><div class="head"><div><h2>API wallet</h2><p>6 keys draw from it</p></div></div><div class="ov-wallet__mid"><span class="ov-wallet__lbl">Balance</span><span class="ov-wallet__amt">${money(S.balance, 2)}</span><span class="ov-wallet__note">Lasts ~${days} days at this week’s pace</span></div><div class="ov-wallet__foot"><span></span><span class="ov-wallet__btns"><button type="button" data-act="topup" aria-label="Top up the wallet">${ic('plus')}</button></span></div></section>
      ${dlCard(`${cardHead('Auto-refill', `${S.auto ? 'On' : 'Off'} · Visa •• 7731`, sw('data-act="auto"', S.auto, 'Auto-refill'))}<div class="row" style="margin-top:12px"><div class="row__t"><b>When under</b></div><div class="row__r"><b>${money(S.rule.under)}</b></div></div><div class="row"><div class="row__t"><b>Add</b></div><div class="row__r"><b>${money(S.rule.add)}</b></div></div><div class="toolbar" style="margin-top:12px"><button class="btn btn--sm" type="button" data-act="rule">Edit rule</button></div>`)}</div>
      <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="card stat"><span class="stat__l">Added this month</span><span class="mid">$240</span></div><div class="card stat"><span class="stat__l">Spent this month</span><span class="mid">$8,379</span></div><div class="card stat"><span class="stat__l">Last top-up</span><span class="mid">$15,000</span><span class="chip">Oct 17</span></div></div>
      ${dlCard(`${cardHead('History', 'Usage is charged once a day; top-ups land at once', segBtns('hist', [['all', 'All'], ['topup', 'Top-ups'], ['usage', 'Usage'], ['credit', 'Credits']], f))}${table([['When'], ['Description'], ['Method'], ['Amount', 'num']], rows)}`)}`;
    } else if (tab === 'budgets') {
      const spent = 8379, p = Math.min(1, spent / S.budget), on = Math.round(p * 30), spare = S.budget - 9736;
      const proj = [['Customer support', 4354, 5500], ['Analytics', 2188, 2800], ['Internal tools', 1398, 1800], ['Sales', 439, 900]];
      body = `${dlCard(`${cardHead('Monthly budget', 'November · day 26 of 30')}<div class="budget-row"><span class="mid">${money(spent)}</span><span class="muted-sm">of ${money(S.budget)}</span><span class="chip">${Math.round(p * 100)}%</span></div><div class="dpills" role="meter" aria-valuenow="${Math.round(p * 100)}" aria-valuemin="0" aria-valuemax="100" aria-label="Spent ${Math.round(p * 100)}% of the monthly budget">${Array.from({ length: 30 }, (_, i) => `<i class="dpills__p${i < on ? ' is-on' : ''}"></i>`).join('')}</div><p class="forecast"><i></i>Forecast $9,736 by month end · <b>${spare >= 0 ? money(spare) + ' to spare' : money(-spare) + ' over'}</b></p>
      <form class="toolbar" data-form="budget" style="margin-top:16px"><label class="field" style="grid-template-columns:auto 140px;align-items:center;display:grid"><span>Monthly budget</span><input type="number" name="budget" min="1000" step="500" value="${S.budget}"></label><button class="btn btn--sm btn--dark">Save</button></form>`)}
      ${dlCard(`${cardHead('Project budgets', 'Each project keeps its own limit inside the monthly budget')}${table([['Project'], ['Spent', 'num'], ['Budget', 'num'], ['Used']], proj.map(([n, s, b]) => `<tr><td><b>${n}</b></td><td class="num">${money(s)}</td><td class="num">${money(b)}</td><td style="width:34%"><div class="meter__r" style="grid-template-columns:1fr 44px">${meter((s / b) * 100, s / b > .85 ? '' : 'lime')}<b>${Math.round((s / b) * 100)}%</b></div></td></tr>`))}`)}`;
    } else if (tab === 'invoices') {
      const inv = [['Nov 2026', 'In progress', 8379, 'Open'], ['Oct 2026', 'INV-2026-10', 9412.18, 'Paid'], ['Sep 2026', 'INV-2026-09', 8771.4, 'Paid'], ['Aug 2026', 'INV-2026-08', 7904.05, 'Paid'], ['Jul 2026', 'INV-2026-07', 6830.77, 'Paid'], ['Jun 2026', 'INV-2026-06', 5126.33, 'Paid']];
      body = dlCard(`${cardHead('Invoices', 'One per month, issued on the 1st')}${table([['Period'], ['Number'], ['Status'], ['Amount', 'num'], ['', 'num']], inv.map(([p, n, a, s]) => `<tr><td><b>${p}</b></td><td class="mono">${n}</td><td><span class="st ${s === 'Open' ? 'is-bad' : ''}">${s}</span></td><td class="num">${money(a, 2)}</td><td class="num">${s === 'Paid' ? `<button class="btn btn--sm" type="button" data-act="toast" data-m="Downloading ${n}.pdf">${ic('download')}PDF</button>` : ''}</td></tr>`))}`);
    } else {
      body = dlCard(`${cardHead('Payment methods', 'Used for top-ups and auto-refill', `<button class="btn btn--sm" type="button" data-act="addcard">${ic('plus')}Add a card</button>`)}${S.cards.map((c, i) => `<div class="row"><div class="cc"><span class="cc__chip ${c.def ? '' : 'cc__chip--b'}">${c.brand.slice(0, 4).toUpperCase()}</span><div class="row__t"><b>${c.brand} •• ${c.last}</b><small>Expires ${c.exp}${c.def ? ' · Default for auto-refill' : ''}</small></div></div>${c.def ? '<span class="chip chip--lime">Default</span>' : `<button class="btn btn--sm" type="button" data-act="defcard" data-i="${i}">Make default</button>`}</div>`).join('')}`);
    }
    return { title: 'Billing', html: `${head('Billing', `${money(S.balance)} in the wallet · $8,379 spent this month of ${money(S.budget)}`, `<button class="btn btn--dark" type="button" data-act="topup">${ic('plus')}Top up</button>`)}<div class="toolbar">${tabs('billing', tab, T)}</div>${body}` };
  };

  /* Prompt cache */
  P.cache = (tab) => {
    const T = [['overview', 'Overview'], ['prefixes', 'Cached prefixes', S.prefixes.length]]; tab = pick(tab, T);
    let body = '';
    if (tab === 'overview') {
      const sp = SPANS[S.cacheSpan], b = buckets(S.cacheSpan, 'all');
      const cached = b.reduce((a, x) => a + x.cached, 0), fresh = b.reduce((a, x) => a + x.fresh, 0), inp = cached + fresh;
      const hb = b.map((x) => ({ name: x.name, label: x.label, hit: Math.max(.3, Math.min(.95, x.hit)) }));
      const gains = [['SQL & BI Analyst', 402], ['Docs Search', 204], ['Support Copilot', 151], ['Workflow Router', 43], ['Invoice Extractor', 20], ['Ticket Triage', 17], ['Code Review Bot', 15]];
      const byModel = [...MODELS].sort((a, c) => c.hit - a.hit);
      body = `<div class="toolbar">${segBtns('cacheSpan', ['24h', '7d', '30d', '90d'], S.cacheSpan)}</div>
      <div class="two">${dlCard(`${cardHead('Cache hit rate', 'Share of input tokens served from cache')}<div class="budget-row"><span class="mid">${pct(cached / inp)}</span><span class="muted-sm">${compact(cached)} of ${compact(inp)} input</span></div>${stack(hb, [{ k: 'hit', c: 'sw-c', l: 'Hit rate', f: pct }], pct, { max: 1, label: 'Cache hit rate over time' })}`)}
      <div style="display:grid;gap:14px;align-content:start">${dlCard(`${cardHead('Saved by the cache', `Last ${sp.txt.replace('last ', '')}`)}<div class="budget-row"><span class="mid">${money(sp.saved)}</span></div><p class="forecast" style="margin-top:10px">Cached input costs a tenth of fresh input. Without the cache this range would have cost ${money(sp.spend + sp.saved)} instead of ${money(sp.spend)}.</p><div class="toolbar" style="margin-top:14px"><a class="btn btn--sm" href="#/cache/prefixes">Manage prefixes</a></div>`)}
      ${dlCard(`${cardHead('Hit rate by model', 'Best first')}${byModel.map((m) => `<div class="meter__r" style="grid-template-columns:96px 1fr 40px;margin-top:10px"><span>${m.n}</span>${meter(m.hit * 100, 'lime')}<b>${pct(m.hit)}</b></div>`).join('')}`)}</div></div>
      ${dlCard(`${cardHead('Who gains most', 'Savings from each agent’s cached prefixes')}${gains.map(([n, v]) => `<div class="meter__r" style="grid-template-columns:150px 1fr 56px;margin-top:10px"><span>${n}</span>${meter((v / 402) * 100)}<b>${money(v)}</b></div>`).join('')}`)}
      ${dlCard(`${cardHead('Cached and fresh', 'Input tokens per period')}<div class="legend2"><span><i class="dot sw-c"></i>Cached <b>${compact(cached)}</b></span><span><i class="dot sw-i"></i>Fresh <b>${compact(fresh)}</b></span></div>${stack(b, [{ k: 'cached', c: 'sw-c', l: 'Cached', f: compact }, { k: 'fresh', c: 'sw-i', l: 'Fresh', f: compact }], compact, { label: 'Cached and fresh input' })}`)}`;
    } else {
      body = dlCard(`${cardHead('Cached prefixes', 'Static instructions each agent sends first, kept warm for reuse')}${table([['Prefix'], ['Agent'], ['Size', 'num'], ['Kept for', 'num'], ['Hit rate'], ['Saved', 'num'], ['On', 'num']], S.prefixes.map((p, i) => `<tr><td class="mono">${p.n}</td><td>${p.a}</td><td class="num">${p.size}</td><td class="num">${p.ttl}</td><td style="width:20%"><div class="meter__r" style="grid-template-columns:1fr 40px">${meter(p.hit * 100, 'lime')}<b>${pct(p.hit)}</b></div></td><td class="num">${money(p.saved)}</td><td class="num">${sw(`data-act="prefix" data-i="${i}"`, p.on, 'Cache ' + p.n)}</td></tr>`))}`);
    }
    return { title: 'Prompt cache', html: `${head('Prompt cache', '66% of today’s input came from cache · $78 saved today')}<div class="toolbar">${tabs('cache', tab, T)}</div>${body}` };
  };

  /* Guardrails */
  P.guardrails = (tab) => {
    const T = [['policies', 'Policies'], ['incidents', 'Incidents', S.incidents.length]]; tab = pick(tab, T);
    const on = S.policies.filter((p) => p.on).length, caught = S.policies.reduce((a, p) => a + (p.on ? p.count : 0), 0);
    let body = '';
    if (tab === 'policies') {
      body = `<div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="card stat"><span class="stat__l">Policies on</span><span class="mid">${on} of ${S.policies.length}</span><span class="chip">Checked on every request, in about 40 ms</span></div><div class="card stat"><span class="stat__l">Caught this month</span><span class="mid">${int(caught)}</span><span class="chip">1,284 were personal data</span></div><div class="card stat"><span class="stat__l">To review</span><span class="mid">${S.incidents.length}</span><a class="chip chip--warn" href="#/guardrails/incidents">Open incidents</a></div></div>
      ${dlCard(S.policies.map((p, i) => `<div class="row"><div class="row__t"><b>${p.n} <span class="chip">${p.where}</span></b><small>${p.d}</small></div><div class="row__r"><div class="seg" role="group" aria-label="Action">${['Block', 'Redact', 'Flag'].map((m) => `<button type="button" data-act="mode" data-i="${i}" data-v="${m}" aria-pressed="${p.mode === m}">${m}</button>`).join('')}</div><span class="n"><b>${int(p.count)}</b>this month</span>${sw(`data-act="policy" data-i="${i}"`, p.on, p.n)}</div></div>`).join(''))}`;
    } else {
      body = S.incidents.length ? dlCard(`${cardHead('Open incidents', 'Resolve each one once someone has looked at it')}${S.incidents.map((n, i) => `<div class="row"><div class="row__t"><b>${n.title}</b><small>${n.policy} · ${n.agent} · <span class="mono">${n.req}</span> · ${n.when}</small></div><div class="row__r"><span class="st ${n.action === 'Blocked' ? 'is-bad' : ''}">${n.action}</span><a class="btn btn--sm" href="#/logs">View request</a><button class="btn btn--sm btn--dark" type="button" data-act="resolve" data-i="${i}">${ic('check')}Resolve</button></div></div>`).join('')}`) : dlCard('<p class="empty">All clear — nothing to review.</p>');
    }
    return { title: 'Guardrails', html: `${head('Guardrails', `${on} policies on · ${S.incidents.length} incidents to review`)}<div class="toolbar">${tabs('guardrails', tab, T)}</div>${body}` };
  };

  /* Request logs */
  const PROMPTS = {
    copilot: ['Draft a reply to a customer asking about a double charge.', 'Customer says the export button is greyed out — suggest next steps.', 'Rewrite this answer to be friendlier and under 80 words.'],
    sql: ['How many trials converted to paid in November, by plan?', 'Weekly active users by region, last 8 weeks.', 'Which plan has the highest churn since September?'],
    router: ['Route this message: “Need an invoice copy for October”.', 'Is this a billing or a technical question?', 'Review PR #4182: retry logic in the payments client.'],
    docs: ['Summarise this 18-message thread for the on-call engineer.', 'Find the page about rotating API keys.', 'Quote the refund policy for annual plans.'],
    invoice: ['Extract line items from supplier-invoice-8841.pdf.', 'Read totals and VAT from this PDF.'],
    review: ['Review PR #4190: pagination in the admin list.', 'Flag risky changes in this diff.'],
    triage: ['Label this ticket: “can’t log in after password reset”.', 'Assign priority to: “site down for EU customers”.'],
    forecast: ['Draft the weekly demand forecast for the EMEA team.'],
  };
  const LOGS = (() => {
    const r = lcg(99), pool = AGENTS.filter((a) => a.st !== 'paused'), fixed = [
      { a: 'review', p: 0, tok: 4407, lat: 3000, cost: .012, m: 'Ion r2', prompt: PROMPTS.sql[0] },
      { a: 'docs', p: 0, tok: 977, lat: 1100, cost: .0004, m: 'Wren 2 70B', prompt: PROMPTS.docs[0] },
      { a: 'router', p: 0, tok: 2800, lat: 459, cost: .0023, m: 'Atlas mini', prompt: PROMPTS.router[2] },
    ];
    return Array.from({ length: 180 }, (_, i) => {
      const f = fixed[i], ag = f ? AGENTS.find((x) => x.id === f.a) : pool[Math.floor(r() * pool.length)];
      const m = f ? f.m : ag.chain[0], M = mdl(m), bad = i % 16 === 5, tok = f ? f.tok : Math.round(500 + r() * 5500);
      const list = PROMPTS[ag.id];
      return { id: 'req_' + (0x5a3f00 + i * 0x3a1).toString(16), status: bad ? [429, 500, 503, 408][Math.floor(r() * 4)] : 200, prompt: f ? f.prompt : list[Math.floor(r() * list.length)], model: m, agent: ag.n, tok, lat: f ? f.lat : Math.round((bad ? 4000 : M.lat * .6) * (.6 + r() * .9)), cost: f ? f.cost : (tok / 1e6) * (M.inp + M.out) / 2, ago: i === 0 ? 'just now' : i < 60 ? `${i} min ago` : `${Math.floor(i / 60)} h ago` };
    });
  })();
  P.logs = () => {
    const errs = LOGS.filter((l) => l.status !== 200).length;
    return {
      title: 'Request logs',
      html: `${head('Request logs', `${LOGS.length} requests in the last 3 hours · ${errs} failed`, `<button class="btn" type="button" data-act="toast" data-m="CSV export started">${ic('download')}Export CSV</button>`)}
      <div class="toolbar"><div class="seg" role="group" id="log-status">${[['all', 'All'], ['200', '200'], ['err', 'Errors']].map(([v, l], i) => `<button type="button" data-v="${v}" aria-pressed="${i === 0}">${l}${v === 'err' ? `<em>${errs}</em>` : ''}</button>`).join('')}</div>
        <select class="sel" id="log-model" aria-label="Model"><option value="">All models</option>${MODELS.map((m) => `<option>${m.n}</option>`).join('')}</select>
        <select class="sel" id="log-agent" aria-label="Agent"><option value="">All agents</option>${AGENTS.map((a) => `<option>${a.n}</option>`).join('')}</select>
        <input class="inp" id="log-q" type="search" placeholder="Search prompts and IDs" aria-label="Search requests" value="${esc(S.logQuery)}">
        <label class="toggle-l grow"><span>Live tail</span>${sw('id="log-live"', false, 'Live tail')}</label></div>
      <section class="card"><div class="head"><div><h2>Requests</h2><p id="log-count"></p></div></div><div class="tbl-wrap" style="max-height:640px"><table class="tbl"><thead><tr><th>Status</th><th>Request</th><th>Model</th><th>Agent</th><th class="num">Tokens</th><th class="num">Latency</th><th class="num">Cost</th><th class="num">When</th></tr></thead><tbody id="log-body"></tbody></table></div><div class="toolbar" style="margin-top:12px;justify-content:center"><button class="btn btn--sm" type="button" id="log-more">Show more</button></div></section>`,
      mount(root) {
        let status = 'all', limit = 40, rows = LOGS.slice();
        const body = $('#log-body', root), count = $('#log-count', root), more = $('#log-more', root);
        const paint = () => {
          const q = $('#log-q', root).value.trim().toLowerCase(), m = $('#log-model', root).value, a = $('#log-agent', root).value;
          S.logQuery = q;
          const list = rows.filter((l) => (status === 'all' || (status === '200' ? l.status === 200 : l.status !== 200)) && (!m || l.model === m) && (!a || l.agent === a) && (!q || l.prompt.toLowerCase().includes(q) || l.id.includes(q) || l.agent.toLowerCase().includes(q)));
          body.innerHTML = list.slice(0, limit).map((l) => `<tr><td><span class="st ${l.status !== 200 ? 'is-bad' : ''}">${l.status}</span></td><td style="max-width:340px"><span class="mono">${l.id}</span><small style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(l.prompt)}</small></td><td>${l.model}</td><td>${l.agent}</td><td class="num">${int(l.tok)}</td><td class="num">${ms(l.lat)}</td><td class="num">${money(l.cost, l.cost < .01 ? 4 : 3)}</td><td class="num">${l.ago}</td></tr>`).join('') || '<tr><td colspan="8" class="empty">No requests match.</td></tr>';
          count.textContent = `Showing ${Math.min(limit, list.length)} of ${list.length}`;
          more.hidden = list.length <= limit;
        };
        $('#log-status', root).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; status = b.dataset.v; $$('#log-status button', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); limit = 40; paint(); });
        ['#log-model', '#log-agent'].forEach((s) => $(s, root).addEventListener('change', () => { limit = 40; paint(); }));
        $('#log-q', root).addEventListener('input', () => { limit = 40; paint(); });
        more.addEventListener('click', () => { limit += 40; paint(); });
        $('#log-live', root).addEventListener('change', (e) => {
          clearInterval(S.timer);
          if (e.target.checked && !reduce) S.timer = setInterval(() => {
            const base = LOGS[Math.floor(Math.random() * 20)];
            rows.unshift({ ...base, id: 'req_' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0'), ago: 'just now', status: Math.random() < .06 ? 500 : 200 });
            paint();
          }, 2500);
        });
        paint();
      },
    };
  };

  /* API keys */
  P.keys = (tab) => {
    const f = S.keyFilter, act = S.keys.filter((k) => k.on).length, projects = [...new Set(S.keys.map((k) => k.project))];
    const list = S.keys.map((k, i) => ({ ...k, i })).filter((k) => (f.project === 'all' || k.project === f.project) && (f.status === 'all' || (f.status === 'active') === k.on));
    const total = S.keys.reduce((a, k) => a + k.spend, 0) || 1, cols = ['var(--ink)', 'var(--accent-2)', 'var(--mid)', 'var(--warm)', '#8d8b85', '#c7c4bb'];
    const act2 = S.keys.filter((k) => k.on && k.spend);
    return {
      title: 'API keys', open: tab === 'new',
      html: `${head('API keys', `${act} active keys across ${new Set(S.keys.filter((k) => k.on).map((k) => k.project)).size} projects`, `<button class="btn btn--dark" type="button" data-act="newkey">${ic('plus')}New API key</button>`)}
      ${dlCard(`${cardHead('Usage by key', 'Share of the last 30 days')}<div class="share" role="img" aria-label="Share of spend by key">${act2.map((k, i) => `<i style="flex:${k.spend};background:${cols[i % 6]}"></i>`).join('')}</div><div class="legend2" style="margin-top:14px">${act2.map((k, i) => `<span><i class="dot" style="background:${cols[i % 6]}"></i>${k.name} <b>${money(k.spend)}</b></span>`).join('')}</div>`)}
      <div class="toolbar">${select('keyFilter.project', [['all', 'All projects'], ...projects], f.project, 'Project')}${segBtns('keyFilter.status', [['active', 'Active'], ['revoked', 'Revoked'], ['all', 'All']], f.status)}</div>
      ${dlCard(table([['Key'], ['Project'], ['Scopes'], ['Last used'], ['Limit', 'num'], ['30 days', 'num'], ['', 'num']], list.map((k) => `<tr><td><b>${k.name}</b><small class="mono">tk_live_${k.pre}••••••••</small></td><td>${k.project}</td><td>${k.scopes.map((s) => `<span class="tag" style="margin-right:4px">${s}</span>`).join('')}</td><td>${k.last}${k.by ? `<small>by ${k.by}</small>` : ''}</td><td class="num">${k.limit}</td><td class="num">${money(k.spend)}</td><td class="num">${k.on ? `<button class="btn btn--sm" type="button" data-act="revoke" data-i="${k.i}">Revoke</button>` : '<span class="st is-bad">Revoked</span>'}</td></tr>`)) || '')}`,
    };
  };

  /* Team */
  P.team = (tab) => {
    const T = [['members', 'Members', S.team.length], ['roles', 'Roles']]; tab = pick(tab, T);
    const f = S.teamFilter, cnt = (r) => S.team.filter((m) => m.r === r).length;
    let body = '';
    if (tab === 'members') {
      const list = S.team.map((m, i) => ({ ...m, i })).filter((m) => f === 'All' || m.r === f);
      body = `<div class="toolbar">${segBtns('teamFilter', ['All', 'Owner', 'Admin', 'Developer', 'Viewer'], f, { All: S.team.length, Owner: cnt('Owner'), Admin: cnt('Admin'), Developer: cnt('Developer'), Viewer: cnt('Viewer') })}</div>
      ${dlCard(table([['Name'], ['Projects'], ['Role'], ['Last seen', 'num']], list.map((m) => `<tr><td><span class="who">${avatar(m.n)}<span><b>${m.n}${m.you ? ' <span class="chip">You</span>' : ''}</b><small>${m.t}</small></span></span></td><td>${m.p}</td><td>${m.r === 'Owner' ? '<span class="chip chip--lime">Owner</span>' : `<select class="sel" data-act="role" data-i="${m.i}" aria-label="Role for ${m.n}">${['Admin', 'Developer', 'Viewer'].map((r) => `<option${m.r === r ? ' selected' : ''}>${r}</option>`).join('')}</select>`}</td><td class="num">${m.seen}</td></tr>`)))}`;
    } else {
      const perm = [['See usage, logs and costs', 1, 1, 1, 1], ['Create and revoke API keys', 1, 1, 1, 0], ['Change agents and routing', 1, 1, 1, 0], ['Edit guardrail policies', 1, 1, 0, 0], ['Manage billing and budgets', 1, 1, 0, 0], ['Invite and remove people', 1, 1, 0, 0], ['Delete the workspace', 1, 0, 0, 0]];
      body = dlCard(`${cardHead('What each role can do')}${table([['Permission'], ['Owner', 'num'], ['Admin', 'num'], ['Developer', 'num'], ['Viewer', 'num']], perm.map(([n, ...v]) => `<tr><td>${n}</td>${v.map((x) => `<td class="num">${x ? '<span class="pos">✓</span>' : '–'}</td>`).join('')}</tr>`))}`);
    }
    return { title: 'Team', html: `${head('Team', `${S.team.length} people · ${cnt('Admin')} admins`, `<button class="btn btn--dark" type="button" data-act="invite">${ic('plus')}Invite teammate</button>`)}<div class="toolbar">${tabs('team', tab, T)}</div>${body}` };
  };

  /* Settings */
  P.settings = (tab) => {
    const T = [['profile', 'Profile'], ['workspace', 'Workspace'], ['notifications', 'Notifications'], ['appearance', 'Appearance'], ['data', 'Data']]; tab = pick(tab, T);
    const field = (l, n, v, t = 'text', w = false) => `<label class="field${w ? ' field--w' : ''}">${l}<input name="${n}" type="${t}" value="${esc(v)}"></label>`;
    let body = '';
    if (tab === 'profile') body = dlCard(`<div class="who" style="margin-bottom:18px"><span class="av" style="width:56px;height:56px;font-size:18px;background:${GRAD[0]};color:#fff">AO</span><span><b style="font-size:18px">Amara Osei</b><small>Platform lead · Owner · Quarry Labs</small></span></div><form class="form form--2" data-form="save" data-m="Profile saved">${field('Full name', 'n', 'Amara Osei')}${field('Title', 't', 'Platform lead')}${field('Work email', 'e', 'amara@quarrylabs.example', 'email', true)}<div class="field--w"><button class="btn btn--dark">Save profile</button></div></form>`);
    else if (tab === 'workspace') body = dlCard(`${cardHead('Workspace defaults')}<form class="form form--2" data-form="save" data-m="Workspace saved" style="margin-top:14px">${field('Workspace name', 'w', 'Quarry Labs')}<label class="field">Default model<select class="sel" style="border-radius:14px;height:46px;background-color:var(--card-2)">${MODELS.map((m) => `<option${m.n === 'Atlas mini' ? ' selected' : ''}>${m.n}</option>`).join('')}</select></label><label class="field">Time zone<select class="sel" style="border-radius:14px;height:46px;background-color:var(--card-2)"><option>Berlin (UTC+1)</option><option>London (UTC+0)</option><option>New York (UTC−5)</option></select></label><label class="field">Currency<select class="sel" style="border-radius:14px;height:46px;background-color:var(--card-2)"><option>US dollar</option><option>Euro</option></select></label><div class="field--w"><button class="btn btn--dark">Save workspace</button></div></form>`);
    else if (tab === 'notifications') body = dlCard(`${cardHead('Alerts', 'Sent to amara@quarrylabs.example')}${S.notif.map((n, i) => `<div class="row"><div class="row__t"><b>${n.n}</b><small>${n.d}</small></div>${sw(`data-act="notif" data-i="${i}"`, n.on, n.n)}</div>`).join('')}`);
    else if (tab === 'appearance') {
      const dark = document.documentElement.dataset.theme === 'dark', mini = $('.app').classList.contains('is-mini');
      body = dlCard(`${cardHead('Appearance', 'How Tokari looks on this device')}<div class="row" style="margin-top:12px"><div class="row__t"><b>Theme</b><small>Light is the default; dark keeps the same palette on near-black.</small></div><div class="seg" role="group" aria-label="Theme">${['Light', 'Dark'].map((t) => `<button type="button" data-act="theme" data-v="${t.toLowerCase()}" aria-pressed="${dark === (t === 'Dark')}">${t}</button>`).join('')}</div></div><div class="row"><div class="row__t"><b>Folded sidebar</b><small>Show icons only and give the content more room.</small></div>${sw('data-act="fold"', mini, 'Folded sidebar')}</div><div class="row"><div class="row__t"><b>Calm mode</b><small>Turns off charts animating in and the live dots.</small></div>${sw('data-act="calm"', S.settingsCalm, 'Calm mode')}</div>`);
    } else body = dlCard(`${cardHead('Data', 'What Tokari keeps and for how long')}<div class="row" style="margin-top:12px"><div class="row__t"><b>Log retention</b><small>Prompts and replies are deleted after this time. Metadata stays.</small></div><select class="sel" aria-label="Retention"><option>30 days</option><option selected>90 days</option><option>1 year</option></select></div><div class="row"><div class="row__t"><b>Export workspace data</b><small>Requests, keys metadata and billing history as a zip.</small></div><button class="btn" type="button" data-act="toast" data-m="Export queued — we’ll email you a link">${ic('download')}Export</button></div><div class="row"><div class="row__t"><b>Delete workspace</b><small>Removes everything for all 14 people. This can’t be undone.</small></div><button class="btn" type="button" data-act="toast" data-m="Disabled in this demo" style="color:var(--warm-text)">Delete…</button></div>`);
    return { title: 'Settings', html: `${head('Settings', 'You, the workspace’s defaults, alerts and how Tokari looks.')}<div class="toolbar">${tabs('settings', tab, T)}</div>${body}` };
  };

  /* Help */
  const FAQ = {
    Billing: [['Why is my wallet charged once a day?', 'Usage is totalled at 11:59 PM and taken from the wallet in one go, so the history stays readable. Top-ups land at once.'], ['What happens when the wallet runs out?', 'Requests keep working for up to 15 minutes while auto-refill tries your card. After that, keys return a 402 until you top up.'], ['Can a project have its own budget?', 'Yes. Open Billing → Budgets and set a limit per project inside the monthly budget.']],
    'Prompt cache': [['Why did my cache hit rate drop?', 'Usually a prefix changed. Even one edited word near the top invalidates it, so compare the prefix version in Cached prefixes.'], ['Does a longer TTL cost more?', 'A one-hour TTL costs a little more to write than five minutes, but pays back after about two reads.']],
    Agents: [['What is a model chain?', 'The ordered list of models an agent tries. The first is used by default; the next takes over when a reply needs a second pass or the first one fails.'], ['Why is an agent marked failing?', 'When more than 10% of its runs end in an error during the last hour. Open the agent to see the failing step.']],
    Keys: [['Can I see a key’s secret again?', 'No. The secret is shown once when you create it. Revoke the key and create a new one if it’s lost.'], ['What are scopes?', 'Scopes limit what a key can call: completions, embeddings or files. A key with only completions can’t read uploaded files.']],
    Guardrails: [['Do guardrails slow requests down?', 'Checks run in about 40 ms per request, in parallel with routing, so most replies are unaffected.'], ['What is the difference between Block, Redact and Flag?', 'Block stops the request, Redact masks the sensitive part and continues, Flag lets it through and opens an incident.']],
  };
  P.help = (tab) => {
    const T = [['guides', 'Guides'], ['contact', 'Contact'], ['status', 'Status']]; tab = pick(tab, T);
    let body = '';
    if (tab === 'guides') body = `<div class="toolbar"><input class="inp" id="faq-q" type="search" placeholder="Search the guides" aria-label="Search the guides" style="min-width:min(100%,340px)"></div><div class="faqs" id="faqs">${Object.entries(FAQ).map(([g, qs]) => `<section class="card" data-g>${`<h3 class="h3">${g}</h3>`}${qs.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`).join('')}</div><p class="empty" id="faq-empty" hidden>No guide matches that.</p>`;
    else if (tab === 'contact') body = `<div class="two">${dlCard(`${cardHead('Write to us', 'A person replies, usually within four hours')}<form class="form" data-form="save" data-m="Message sent — we’ll reply by email" style="margin-top:14px"><label class="field">Topic<select class="sel" style="border-radius:14px;height:46px;background-color:var(--card-2)"><option>Billing</option><option>An agent is failing</option><option>Keys and access</option><option>Something else</option></select></label><label class="field">Message<textarea rows="5" required placeholder="What happened, and what did you expect?"></textarea></label><div><button class="btn btn--dark">Send message</button></div></form>`)}${dlCard(`${cardHead('Other ways')}<div class="row" style="margin-top:8px"><div class="row__t"><b>Email</b><small>support@tokari.example</small></div></div><div class="row"><div class="row__t"><b>Hours</b><small>Monday to Friday, 08:00–18:00 CET. Scale plan includes weekend cover for outages.</small></div></div><div class="row"><div class="row__t"><b>Your plan</b><small>Scale · priority queue</small></div><span class="chip chip--lime">Priority</span></div>`)}</div>`;
    else {
      const r = lcg(11);
      body = dlCard(`${cardHead('All systems operational', 'One model slowed down on Nov 18')}${table([['Model'], ['Median reply', 'num'], ['Uptime', 'num'], ['Last 30 days']], MODELS.map((m) => { const bad = m.n === 'Ion r2' ? 12 : -1; return `<tr><td><b>${m.n}</b><small>${m.v}</small></td><td class="num">${ms(m.lat)}</td><td class="num">${bad >= 0 ? '99.82%' : '99.99%'}</td><td style="min-width:260px"><div class="upt">${Array.from({ length: 30 }, (_, i) => `<i${i === bad ? ' class="is-slow" title="Slow replies for 40 minutes"' : ''}></i>`).join('')}</div></td></tr>`; }))}`);
      void r;
    }
    return { title: 'Help', html: `${head('Help', 'Answers, a way to reach us, and how the models are doing')}<div class="toolbar">${tabs('help', tab, T)}</div>${body}`, mount(root) {
      const q = $('#faq-q', root); if (!q) return;
      q.addEventListener('input', () => {
        const v = q.value.trim().toLowerCase(); let any = false;
        $$('[data-g]', root).forEach((g) => { let n = 0; $$('.faq', g).forEach((f) => { const hit = !v || f.textContent.toLowerCase().includes(v); f.hidden = !hit; if (hit) n++; }); g.hidden = !n; if (n) any = true; });
        $('#faq-empty', root).hidden = any;
      });
    } };
  };

  /* ---------- actions ---------- */
  const A = {
    toast: (t) => toast(t.dataset.m),
    agent(t) { const a = AGENTS.find((x) => x.id === t.dataset.id); if (a.st === 'paused') { a.st = a.prev || 'live'; a.today = a.today || 0; } else { a.prev = a.st; a.st = 'paused'; } toast(`${a.n} ${a.st === 'paused' ? 'paused' : 'resumed'}`); refresh(); },
    topup() { if (location.hash.startsWith('#/billing') && !/budgets|invoices|methods/.test(location.hash)) { const p = $('#topup'); if (p) { p.hidden = !p.hidden; if (!p.hidden) $('#topup-amt').focus(); return; } } location.hash = '#/billing/topup'; },
    preset(t) { $('#topup-amt').value = t.dataset.v; },
    addfunds() {
      const v = +$('#topup-amt').value;
      if (!(v >= 10)) return toast('Enter at least $10');
      S.balance += v; S.history.unshift({ when: 'Just now', desc: 'Top-up', method: 'Visa •• 7731', amt: v, type: 'topup' });
      syncChrome(); toast(`${money(v)} added to the wallet`); location.hash = '#/billing/wallet'; refresh();
    },
    auto(t) { S.auto = t.checked; syncChrome(); refresh(); },
    rule() { dialog(`<h2>Edit auto-refill</h2><label class="field">When the balance is under<input name="u" type="number" min="100" step="100" value="${S.rule.under}"></label><label class="field">Add<input name="a" type="number" min="100" step="100" value="${S.rule.add}"></label>${dlgBtns('Save rule')}`, (d, f) => { const u = +f.get('u'), a = +f.get('a'); if (!(u > 0 && a > 0)) return false; S.rule = { under: u, add: a }; toast('Auto-refill rule saved'); refresh(); }); },
    addcard() { dialog(`<h2>Add a card</h2><label class="field">Brand<select name="b" class="sel" style="border-radius:14px;height:46px;background-color:var(--card-2)"><option>Visa</option><option>Mastercard</option><option>Amex</option></select></label><label class="field">Last four digits<input name="l" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="1234"></label><label class="field">Expires<input name="e" placeholder="MM/YY" pattern="(0[1-9]|1[0-2])/[0-9]{2}" required></label>${dlgBtns('Add card')}`, (d, f) => { S.cards.push({ brand: f.get('b'), last: f.get('l'), exp: f.get('e'), def: false }); toast('Card added'); refresh(); }); },
    defcard(t) { S.cards.forEach((c, i) => { c.def = i === +t.dataset.i; }); toast('Default card updated'); refresh(); },
    prefix(t) { S.prefixes[+t.dataset.i].on = t.checked; toast(t.checked ? 'Prefix cached' : 'Prefix no longer cached'); },
    route(t) { S.routes[+t.dataset.i].on = t.checked; toast(t.checked ? 'Rule on' : 'Rule off'); },
    mode(t) { S.policies[+t.dataset.i].mode = t.dataset.v; refresh(); },
    policy(t) { S.policies[+t.dataset.i].on = t.checked; syncChrome(); refresh(); },
    resolve(t) { const [n] = S.incidents.splice(+t.dataset.i, 1); syncChrome(); toast(`${n.title} resolved`); refresh(); },
    newkey() {
      const projects = [...new Set(S.keys.map((k) => k.project))];
      dialog(`<h2>New API key</h2><label class="field">Name<input name="n" required placeholder="e.g. billing-bot" pattern="[a-z0-9-]+" title="Lowercase letters, numbers and dashes"></label><label class="field">Project<select name="p" class="sel" style="border-radius:14px;height:46px;background-color:var(--card-2)">${projects.map((p) => `<option>${p}</option>`).join('')}</select></label><fieldset class="field" style="border:0;padding:0;margin:0"><span>Scopes</span><span class="chips">${['completions', 'embeddings', 'files'].map((s, i) => `<label class="tag"><input type="checkbox" name="s" value="${s}"${i === 0 ? ' checked' : ''} style="margin-right:6px">${s}</label>`).join('')}</span></fieldset>${dlgBtns('Create key')}`, (d, f) => {
        const bytes = crypto.getRandomValues(new Uint8Array(18)), secret = 'tk_live_' + [...bytes].map((b) => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('');
        S.keys.unshift({ name: f.get('n'), pre: secret.slice(8, 12), project: f.get('p'), scopes: f.getAll('s').length ? f.getAll('s') : ['completions'], last: 'never', by: '', limit: '600 rpm', spend: 0, on: true });
        setTimeout(() => { refresh(); dialog(`<h2>Copy your key now</h2><p class="muted-sm">It won’t be shown again.</p><div class="secret mono">${secret}</div><div class="dlg__act"><button class="btn" type="button" id="copy-secret">${ic('copy')}Copy</button><button class="btn btn--dark" value="ok">Done</button></div>`); $('#copy-secret').addEventListener('click', () => { navigator.clipboard?.writeText(secret).then(() => toast('Key copied'), () => toast('Select the key and copy it manually')); }); }, 0);
      });
    },
    revoke(t) { const k = S.keys[+t.dataset.i]; k.on = false; toast(`${k.name} revoked`); refresh(); },
    invite() { dialog(`<h2>Invite a teammate</h2><label class="field">Work email<input name="e" type="email" required placeholder="name@quarrylabs.example"></label><label class="field">Role<select name="r" class="sel" style="border-radius:14px;height:46px;background-color:var(--card-2)"><option>Developer</option><option>Admin</option><option>Viewer</option></select></label>${dlgBtns('Send invite')}`, (d, f) => { const e = f.get('e'), n = e.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()); S.team.push({ n, t: 'Invited', p: 'No projects yet', r: f.get('r'), seen: 'Pending' }); toast(`Invite sent to ${e}`); refresh(); }); },
    role(t) { S.team[+t.dataset.i].r = t.value; toast('Role updated'); refresh(); },
    notif(t) { S.notif[+t.dataset.i].on = t.checked; },
    theme(t) { const dark = document.documentElement.dataset.theme === 'dark'; if ((t.dataset.v === 'dark') !== dark) $('#theme').click(); setTimeout(refresh, reduce ? 0 : 420); },
    fold(t) { if (t.checked !== $('.app').classList.contains('is-mini')) $('.side__fold').click(); },
    calm(t) { S.settingsCalm = t.checked; document.documentElement.toggleAttribute('data-calm', t.checked); },
  };
  const setPath = (path, v) => { const k = path.split('.'); let o = S; while (k.length > 1) o = o[k.shift()]; o[k[0]] = v; };

  /* ---------- router ---------- */
  const view = $('#view-overview'), pg = $('#page');
  const M = window.TokariMotion;
  let current = null, token = 0;
  const parse = () => { const [, r = 'overview', tab = ''] = location.hash.split('/'); return { r: P[r] ? r : 'overview', tab }; };

  // Swap the DOM for the target route; returns the host element holding the new content
  function swap(r, tab, keep) {
    clearInterval(S.timer);
    $$('dialog').forEach((d) => d.close());
    let host;
    if (r === 'overview') { view.hidden = false; pg.hidden = true; pg.innerHTML = ''; document.title = 'Overview — Tokari'; host = view; }
    else {
      const p = P[r](tab);
      view.hidden = true; pg.hidden = false; pg.innerHTML = p.html; document.title = `${p.title} — Tokari`;
      if (p.mount) p.mount(pg);
      if (p.open && !keep) setTimeout(A.newkey, 0);
      host = pg;
    }
    $$('.nav a').forEach((a) => { const on = a.dataset.route === r; if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    syncChrome();
    return host;
  }

  // keep = re-render in place after a state change (no exit, no entrance); otherwise a navigation
  function route(keep) {
    const { r, tab } = parse();
    const id = ++token, y = window.scrollY;
    const hostNow = current && current.r === 'overview' ? view : pg;
    const kind = !current ? 'first' : keep ? 'refresh' : current.r !== r ? 'page' : 'tab';

    const finish = () => {
      if (id !== token) return;
      const host = swap(r, tab, keep);
      window.scrollTo(0, keep ? y : 0);
      current = { r, tab };
      if (!M) return;
      const quiet = kind === 'refresh';
      M.syncSegs(host, r, kind !== 'first');
      M.pill(kind !== 'first');
      M.enter(host, { mode: kind === 'page' || kind === 'first' ? 'page' : kind, quiet });
    };

    if (!M || kind === 'first' || kind === 'refresh' || M.still()) return finish();
    M.exit(hostNow, kind).then((ok) => { if (ok) finish(); });
  }
  const refresh = () => route(true);

  pg.addEventListener('click', (e) => {
    const t = e.target.closest('[data-s],[data-act]');
    if (!t || t.matches('input,select')) return;
    if (t.dataset.s) { setPath(t.dataset.s, t.dataset.v); return refresh(); }
    const fn = A[t.dataset.act]; if (fn) fn(t, e);
  });
  pg.addEventListener('change', (e) => {
    const t = e.target.closest('input,select'); if (!t) return;
    if (t.dataset.s) { setPath(t.dataset.s, t.value); return refresh(); }
    const fn = A[t.dataset.act]; if (fn) fn(t, e);
  });
  pg.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-form]'); if (!f) return;
    e.preventDefault();
    if (f.dataset.form === 'budget') { const v = +new FormData(f).get('budget'); if (v >= 1000) { S.budget = v; toast('Budget saved'); refresh(); } return; }
    toast(f.dataset.m || 'Saved'); f.reset?.();
  });

  /* topbar: search, bell, account, wallet links */
  const search = $('.search input');
  search.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const q = search.value.trim().toLowerCase(); if (!q) return;
    const pages = { usage: 'usage', model: 'models', agent: 'agents', billing: 'billing', wallet: 'billing', cache: 'cache', guard: 'guardrails', log: 'logs', key: 'keys', team: 'team', setting: 'settings', help: 'help' };
    const hit = Object.keys(pages).find((k) => q.includes(k));
    if (hit) location.hash = '#/' + pages[hit];
    else if (AGENTS.some((a) => a.n.toLowerCase().includes(q))) location.hash = '#/agents';
    else if (MODELS.some((m) => m.n.toLowerCase().includes(q))) location.hash = '#/models';
    else { S.logQuery = q; location.hash = '#/logs'; }
    search.value = ''; search.blur();
  });
  const bell = $('#bell');
  bell.addEventListener('click', (e) => {
    e.stopPropagation();
    const old = $('.pop'); if (old) { old.remove(); bell.setAttribute('aria-expanded', 'false'); return; }
    const r = bell.getBoundingClientRect(), pop = document.createElement('div');
    pop.className = 'pop'; pop.style.top = r.bottom + 8 + 'px'; pop.style.right = innerWidth - r.right + 'px';
    pop.innerHTML = `<b>Notifications</b>${[['Forecast Writer is failing', '29% of runs failed in the last hour', '#/agents'], [`${S.incidents.length} guardrail incidents to review`, 'Card number found in a prompt, and 2 more', '#/guardrails/incidents'], ['Auto-refill is on', 'Next top-up when under $2,500', '#/billing']].map(([t, s, h]) => `<a href="${h}"><span>${t}</span><small>${s}</small></a>`).join('')}`;
    document.body.appendChild(pop); bell.setAttribute('aria-expanded', 'true');
    const dot = $('.round__dot', bell); if (dot) dot.hidden = true; bell.setAttribute('aria-label', 'Notifications');
  });
  addEventListener('click', (e) => { const p = $('.pop'); if (p && !e.target.closest('.pop')) { p.remove(); bell.setAttribute('aria-expanded', 'false'); } else if (p && e.target.closest('.pop a')) p.remove(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') $('.pop')?.remove(); });

  addEventListener('hashchange', () => route(false));
  route(false);
})();
