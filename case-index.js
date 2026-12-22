/* ============================================================
   A CLOSER LOOK — the complete case index.
   A single, searchable view of every file in the casebook.
   It reuses the same case data as the archive, so nothing here
   can drift out of sync; the "kind" of each file is read from
   its own status line.
   ============================================================ */
(function () {
  const overlay = document.getElementById('closer');
  if (!overlay) return;

  const listEl = document.getElementById('closer-list');
  const qEl = document.getElementById('closer-q');
  const sortEl = document.getElementById('closer-sort');
  const countEl = document.getElementById('closer-count');
  const emptyEl = document.getElementById('closer-empty');
  const noteEl = document.getElementById('closer-shortlist-note');
  const filterBtns = [...overlay.querySelectorAll('[data-cf]')];
  const KEY = 'unresolved-closer-v1';

  let shortlist = [];
  try { shortlist = JSON.parse(localStorage.getItem(KEY) || '[]').filter(Number.isInteger); } catch (e) { shortlist = []; }
  let activeFilter = '';
  let lastFocus = null;
  let skipFocus = false;

  /* Groups: every file belongs to exactly one. */
  const SETTLED = ['bloop', 'windsorhum', 'somerton', 'zodiac', 'kryptos', 'flannan', 'marfa'];
  const LEGEND = ['bigfoot', 'skinwalker', 'amityville', 'enfield', 'shagharbour', 'bermuda', 'area51', 'denver'];

  function kind(c) {
    if (SETTLED.includes(c.id)) return 'settled';
    if (LEGEND.includes(c.id)) return 'legend';
    return 'open';
  }
  const KIND_LABEL = { open: 'OPEN CASE', settled: 'SOLVED / EXPLAINED', legend: 'LEGEND & CLAIM' };

  const stats = { open: 0, settled: 0, legend: 0 };
  CASES.forEach(c => { stats[kind(c)]++; });
  const totalSources = CASES.reduce((n, c) => n + (c.sources ? c.sources.length : 0), 0);
  const srcEl = document.getElementById('closer-source-total');
  if (srcEl) srcEl.textContent = totalSources;

  // Keep the filter counts honest, whatever the data says.
  filterBtns.forEach(b => {
    const k = b.dataset.cf;
    const i = b.querySelector('i');
    if (i) i.textContent = k ? stats[k] : CASES.length;
  });

  function yearOf(c) {
    const m = String(c.year).match(/\d{3,4}/);
    return m ? parseInt(m[0], 10) : 0;
  }

  function haystack(c, i) {
    const m = (typeof CASE_META !== 'undefined' && CASE_META[c.id]) || {};
    return [c.title, c.short, c.region, c.year, c.kind, c.status, c.summary, m.aliases || '']
      .join(' ').toLowerCase().replace(/[’]/g, "'");
  }

  function score(c, i, words) {
    const hay = haystack(c, i);
    let total = 0;
    for (const w of words) {
      if (!hay.includes(w)) return 0;
      total += 1;
      if (String(c.short).toLowerCase().includes(w)) total += 2;
      if (String(c.region).toLowerCase().includes(w)) total += 1;
    }
    return total;
  }

  function visible() {
    const words = qEl.value.trim().toLowerCase().replace(/[’]/g, "'").split(/\s+/).filter(Boolean);
    let rows = CASES.map((c, i) => ({ c, i }))
      .filter(r => !activeFilter || kind(r.c) === activeFilter)
      .map(r => ({ ...r, s: words.length ? score(r.c, r.i, words) : 1 }))
      .filter(r => r.s > 0);

    const by = sortEl.value;
    const cmp = {
      no: (a, b) => Number(a.c.no) - Number(b.c.no),
      new: (a, b) => yearOf(b.c) - yearOf(a.c) || Number(a.c.no) - Number(b.c.no),
      old: (a, b) => (yearOf(a.c) || 9999) - (yearOf(b.c) || 9999) || Number(a.c.no) - Number(b.c.no),
      az: (a, b) => a.c.title.localeCompare(b.c.title),
      region: (a, b) => a.c.region.localeCompare(b.c.region) || Number(a.c.no) - Number(b.c.no)
    }[by];
    if (words.length) rows.sort((a, b) => b.s - a.s || cmp(a, b));
    else rows.sort(cmp);
    return rows;
  }

  function rowHTML({ c, i }) {
    const k = kind(c);
    const marked = shortlist.includes(i);
    const reviewed = (typeof caseProgress !== 'undefined' && caseProgress[c.id] && caseProgress[c.id].reviewed);
    return `<article class="closer-item${marked ? ' is-marked' : ''}" data-k="${k}">
 <div class="ci-no"><span>FILE</span><b>${c.no}</b><i>${c.symbol}</i></div>
 <div class="ci-main">
  <div class="ci-top"><span class="ci-kind k-${k}">${KIND_LABEL[k]}</span><span>${c.kind}</span><span>${c.year}</span></div>
  <h3><button type="button" class="ci-title" data-ci-open="${i}">${c.title}</button></h3>
  <p class="ci-region">${c.region}</p>
  <p class="ci-sum">${c.summary.length > 190 ? c.summary.slice(0, 187).replace(/\s+\S*$/, '') + '…' : c.summary}</p>
  <div class="ci-meta"><span>${c.facts.length} exhibits</span><span>${c.sources.length} sources</span><span>${c.theories.length} theories</span>${reviewed ? '<span class="ci-done">✓ REVIEWED</span>' : ''}</div>
 </div>
 <div class="ci-actions">
  <button type="button" class="ci-open" data-ci-open="${i}">OPEN DOSSIER ↗</button>
  <button type="button" class="ci-mark" data-ci-mark="${i}" aria-pressed="${marked}">${marked ? '★ ON SHORTLIST' : '☆ SHORTLIST'}</button>
 </div>
</article>`;
  }

  function render() {
    const rows = visible();
    listEl.innerHTML = rows.map(rowHTML).join('');
    emptyEl.hidden = rows.length !== 0;
    countEl.textContent = `${rows.length} of ${CASES.length} files` + (activeFilter ? ` · ${KIND_LABEL[activeFilter].toLowerCase()}` : '');
    noteEl.textContent = shortlist.length ? `${shortlist.length} on your shortlist` : '';
  }

  function saveShortlist() {
    try { localStorage.setItem(KEY, JSON.stringify(shortlist)); } catch (e) { /* private mode */ }
  }

  function openDossier(i) {
    skipFocus = true;
    close();
    if (typeof openCase === 'function') openCase(i);
  }

  function open() {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add('closer-open');
    render();
    setTimeout(() => qEl.focus(), 40);
  }

  function close() {
    overlay.hidden = true;
    document.body.classList.remove('closer-open');
    if (!skipFocus && lastFocus && lastFocus.focus) lastFocus.focus();
    skipFocus = false;
  }

  /* ---- events ---- */
  document.getElementById('open-index').addEventListener('click', open);
  document.getElementById('closer-close').addEventListener('click', close);
  document.getElementById('closer-backdrop').addEventListener('click', close);
  document.getElementById('closer-clear').addEventListener('click', () => {
    qEl.value = ''; activeFilter = '';
    filterBtns.forEach(b => { const on = b.dataset.cf === ''; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
    render(); qEl.focus();
  });
  qEl.addEventListener('input', render);
  sortEl.addEventListener('change', render);
  filterBtns.forEach(b => b.addEventListener('click', () => {
    activeFilter = b.dataset.cf;
    filterBtns.forEach(x => { const on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', String(on)); });
    render();
  }));

  listEl.addEventListener('click', e => {
    const mark = e.target.closest('[data-ci-mark]');
    if (mark) {
      const i = Number(mark.dataset.ciMark);
      shortlist = shortlist.includes(i) ? shortlist.filter(x => x !== i) : [...shortlist, i];
      saveShortlist();
      mark.closest('.closer-item').classList.toggle('is-marked', shortlist.includes(i));
      mark.setAttribute('aria-pressed', String(shortlist.includes(i)));
      mark.textContent = shortlist.includes(i) ? '★ ON SHORTLIST' : '☆ SHORTLIST';
      noteEl.textContent = shortlist.length ? `${shortlist.length} on your shortlist` : '';
      return;
    }
    const go = e.target.closest('[data-ci-open]');
    if (go) openDossier(Number(go.dataset.ciOpen));
  });

  document.addEventListener('keydown', e => {
    if (overlay.hidden) {
      if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        e.preventDefault(); open();
      }
      return;
    }
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') {
      const f = [...overlay.querySelectorAll('button, input, select, [tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
