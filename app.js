// GitHub Pages serves a static document. Never initialize a workspace inside a frame.
if (window.self !== window.top) {
  document.body.replaceChildren('Open TallyVeil in its own tab to review responses.')
  throw new Error('TallyVeil requires a top-level window.')
}
const icons = {
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  add: 'M12 5v14M5 12h14',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  back: 'M20 12H4m7 7-7-7 7-7',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  keyboard:
    'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM5.5 9h.1m3.1 0h.1m3.1 0h.1m3.1 0h.1m3.1 0h.1M5.5 12.2h.1m3.1 0h.1m3.1 0h.1m3.1 0h.1m3.1 0h.1M8 15.5h8',
  check: 'M4 12.5 9.5 18 20 6.5',
  x: 'M6 6l12 12M6 18 18 6',
  dash: 'M5 12h14',
  folder: 'M2 7V5q0-2 2-2h5l3 3h8q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7ZM2 10h20',
  message: 'M7 18 3 21V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7ZM7.5 8h9m-9 5h6',
  target: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 12h.01',
  copy: 'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM15 5q0-2-2-2H5Q3 3 3 5v8q0 2 2 2',
  note: 'M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9l-6 6H7a3 3 0 0 1-3-3ZM14 21v-4q0-2 2-2h4M8 8h8m-8 4h4',
  flag: 'M5 21V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0',
  filters: 'M3 7h4m4 0h10M9 5a2 2 0 1 0 0 4 2 2 0 1 0 0-4ZM3 17h10m4 0h4m-6-2a2 2 0 1 0 0 4 2 2 0 1 0 0-4Z',
  bars: 'M4 21v-9h3v9Zm6.5 0V4h3v17Zm6.5 0V8h3v13Z',
  shield: 'M12 2 3.5 5.5v6c0 5 4.5 9 8.5 10.5 4-1.5 8.5-5.5 8.5-10.5v-6ZM8.5 12l2.3 2.3 4.9-5',
  eye: 'm3 3 18 18M10 5c.7-.2 1.3-.2 2-.2 5.5 0 9 5 10 7.2-.4 1-1.3 2.5-2.6 3.8M6.2 6.5C4 8.1 2.7 10.2 2 12c1 2.2 4.5 7.2 10 7.2 2.1 0 4-.7 5.7-1.8M9.8 9.8a3.1 3.1 0 0 0 4.4 4.4',
  guide: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
  download: 'M12 3v12m-5-5 5 5 5-5M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3',
  upload: 'M12 15V3m-5 5 5-5 5 5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4',
  trash: 'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',
  menu: 'M3 6h18M3 12h18M3 18h18',
  print: 'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
}
const icon = (name, size = 18) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
const el = (id) => document.getElementById(id)
const modal = el('modal')
const main = el('main')
const queue = el('queue')
const key = 'tandem.workspace.v1'
let runs = [],
  active,
  showingReport = false,
  filter = 'All',
  searchText = '',
  reportFilter = 'All',
  openNote = false
let toastTimer,
  dialogType = '',
  importRows = [],
  manualRows = [],
  editIndex = 0,
  inputMode = 'CSV',
  runName = ''
const temporary = new URLSearchParams(location.search).has('temporary')
let storageIssue = ''
let importVersion = 0
const invalidData = 'Saved data could not be validated. It was left untouched. This tab is in memory only.'
const unavailable = 'Browser storage unavailable or full. This tab is in memory only. Export results before closing.'
if (!temporary) {
  let raw
  try {
    raw = localStorage.getItem(key)
    if (raw !== null) {
      const saved = readWorkspace(raw)
      runs = saved.runs
      active = runs.find(run => run.id === saved.active)
    }
  } catch {
    storageIssue = typeof raw === 'string' ? invalidData : unavailable
  }
}
if (!active) {
  active = evaluation('Campus assistant', examples, true)
  runs.push(active)
}
showingReport = active.revealed

function updateStorageStatus() {
  const message = temporary ? 'Temporary workspace. Export results before reloading or closing this tab.' : storageIssue
  el('storage-warning').hidden = !message
  el('storage-warning').textContent = message
  document.querySelectorAll('.save-label').forEach(label => {
    label.textContent = message ? 'In memory only' : 'Saved on this device'
  })
}
function save() {
  if (!temporary && !storageIssue) {
    try {
      localStorage.setItem(key, JSON.stringify({ runs, active: active.id }))
    } catch {
      storageIssue = unavailable
    }
  }
  updateStorageStatus()
}
function notify(text) {
  clearTimeout(toastTimer)
  el('toast').textContent = text
  el('toast').classList.add('show')
  toastTimer = setTimeout(() => el('toast').classList.remove('show'), 2500)
}
function action(name, label, content, extra = '') {
  return `<button class="icon-button" data-action="${name}" aria-label="${esc(label)}" title="${esc(label)}" ${extra}>${content}</button>`
}
function header() {
  el('top').innerHTML = `
    <div class="brand"><img src="./tallyveil.svg" width="35" height="35" alt="">TallyVeil</div>
    <button data-action="library" class="picker" aria-label="Evaluations, current: ${esc(active.name)}">
      ${icon('folder')}<span>${esc(active.name)}</span>${active.sample ? '<small class="pill">Sample</small>' : ''}${icon('down', 15)}
    </button>
    <div class="grow"></div>
    <button data-action="shortcuts" class="subtle shortcuts" title="Keyboard shortcuts">${icon('keyboard', 19)} Shortcuts</button>
    <button data-action="new" class="button dark" aria-label="New evaluation">${icon('add')}<span>New evaluation</span></button>`
}
function entries() {
  const query = searchText.trim().toLowerCase()
  return active.rows
    .map((row, i) => ({ row, i }))
    .filter(({ row }) => !query || [row.title, row.question].some(text => text.toLowerCase().includes(query)))
    .filter(
      ({ row }) =>
        filter === 'All' ||
        (filter === 'Flagged' ? row.flagged : filter === 'Reviewed' ? reviewed(row) : !reviewed(row)),
    )
}
function navigation() {
  const total = active.rows.length,
    done = count(active),
    pct = Math.round((done / total) * 100)
  return `<div class="queue-top">
    <div class="flex"><h2>Review queue</h2>
      <label class="filter ${filter === 'All' ? '' : 'on'}" title="Filter queue">${icon('filters')}
        <select aria-label="Filter queue" class="queue-filter">${['All', 'Pending', 'Reviewed', 'Flagged'].map((f) => `<option ${filter === f ? 'selected' : ''}>${f}</option>`).join('')}</select>
      </label>
    </div>
    <div class="flex progress-text"><span>${done} of ${total} reviewed</span><span>${pct}%</span></div>
    <progress value="${done}" max="${total}" aria-label="Reviewed pairs"></progress>
    <label class="find">${icon('search', 16)}<input type="search" class="queue-search" placeholder="Search questions" aria-label="Search questions" maxlength="120" autocomplete="off" spellcheck="false" value="${esc(searchText)}"><kbd aria-hidden="true">/</kbd></label>
    ${filter === 'All' ? '' : `<button class="pill reset" data-action="reset-filter">${esc(filter)} ${icon('x', 14)}</button>`}
    </div>
    <nav class="queue-list" aria-label="Questions">${queueItems()}</nav>
    <div class="queue-end">
      <button class="button results-btn ${showingReport ? 'active' : ''}" data-action="results">${icon('bars')} View results ${icon('right', 15)}</button>
      <button class="subtle" data-action="privacy">${icon('shield', 16)} <span class="save-label">${temporary || storageIssue ? 'In memory only' : 'Saved on this device'}</span></button>
    </div>`
}
function queueItems() {
  return entries()
        .map(
          ({ row, i }) => `
      <button data-go="${i}" title="${esc(row.title)}" ${!showingReport && i === active.current ? 'aria-current="step"' : ''}>
      <span class="number">${String(i + 1).padStart(2, '0')}</span><span class="truncate">${esc(row.title)}</span>
      ${row.note ? `<span class="has-note" aria-label="Has note">${icon('note', 14)}</span>` : ''}
      ${row.flagged ? `<span class="flag-icon" aria-label="Flagged">${icon('flag', 15)}</span>` : ''}
      <span class="dot ${reviewed(row) ? 'done' : ''}" aria-label="${reviewed(row) ? 'Reviewed' : 'Pending'}">${reviewed(row) ? icon('check', 12) : ''}</span>
      </button>`,
        )
        .join('') || '<p class="empty" role="status">No matching questions</p>'
}
function refreshNav(scroll = false) {
  const offset = queue.querySelector('nav')?.scrollTop || 0
  queue.innerHTML = navigation()
  const list = queue.querySelector('nav')
  list.scrollTop = offset
  const item = list.querySelector('[aria-current]')
  if (scroll && item) {
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop
    if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight
  }
}
function statusIcon(i) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.4"/><path d="${['M9 9l6 6m-6 0 6-6', 'M8 12h8', 'm8 12 2.8 3 5.4-6'][i]}"/></svg>`
}
function rosette(i) {
  const petals = i ? 8 : 6
  return `<svg class="rosette" viewBox="0 0 40 40" aria-hidden="true">
    ${Array.from(
      { length: petals },
      (_, j) => `<g transform="rotate(${(360 * j) / petals} 20 20)">
      ${i ? '<ellipse cx="20" cy="11.5" rx="5.7" ry="10" fill="#15b4ab" opacity=".73"/>' : '<path d="M20 1 30 8 20 25 10 8Z" fill="#7457fa" opacity=".8"/>'}
      </g>`,
    ).join('')}<circle cx="20" cy="20" r="6.3" fill="white"/></svg>`
}
const current = () => active.rows[active.current]
const answer = (row, i) => ((i === 0) !== row.flip ? row.oldText : row.newText)
function card(row, i) {
  const letter = i ? 'B' : 'A'
  const keys = i ? ['J', 'K', 'L'] : ['1', '2', '3']
  return `<section class="card answer ${i ? 'b' : 'a'}">
    <div class="flex">
      <h2>${rosette(i)}Response ${letter}</h2>
      ${action('copy-' + i, 'Copy response ' + letter, icon('copy', 17))}
    </div>
    <p class="body-text">${esc(answer(row, i))}</p>
    <div class="score" role="group" aria-label="Score response ${letter}">
      ${levels.map((level, n) => `<button class="rating ${level}" data-rate="${i}-${n}" aria-pressed="${row.scores[i] === n}" aria-keyshortcuts="${keys[n]}" title="${level} (${keys[n]})">${statusIcon(n)}${level}<kbd aria-hidden="true">${keys[n]}</kbd></button>`).join('')}
    </div>
  </section>`
}
function queueOpener() {
  return `<button class="mobile-queue subtle" data-action="queue">${icon('menu', 17)} Queue · ${count(active)}/${active.rows.length} reviewed</button>`
}
function review() {
  const row = current()
  return `${queueOpener()}
    <div class="flex heading">
      <div class="review-title"><h1>Blind review</h1><span>${icon('eye', 15)} Versions hidden</span></div>
      <div class="tools">
        <button class="button flag" data-action="flag" aria-label="${row.flagged ? 'Flagged' : 'Flag'}" aria-pressed="${row.flagged}">${icon('flag', 16)}<span>${row.flagged ? 'Flagged' : 'Flag'}</span></button>
        <div class="stepper">
          ${action('prev', 'Previous pair', icon('left', 17), active.current === 0 ? 'disabled' : '')}
          <span>${active.current + 1} <span>/</span> ${active.rows.length}</span>
          ${action('next', 'Next pair', icon('right', 17), active.current === active.rows.length - 1 ? 'disabled' : '')}
        </div>
      </div>
    </div>
    <section class="card prompt">
      <svg class="contours" viewBox="0 0 380 124" aria-hidden="true" fill="none">
        ${Array.from({length: 24}, (_, n) => `<path d="M0 ${88+n*2} C130 ${108-n*4}, 152 ${-68+n*5}, 262 ${14+n*3} S380 ${22+n*3}, 420 ${-58+n*4}"/>`).join('')}
      </svg>
      <div class="flex">
        <h2>${icon('message', 18)}User prompt</h2>
        ${action('copy-question', 'Copy user prompt', icon('copy', 17))}
      </div>
      <p class="question">${esc(row.question)}</p>
      <div class="expected">
        ${icon('target', 18)}<div><h3>Expected behavior</h3><p>${esc(row.expected)}</p></div>
      </div>
    </section>
    <div class="flex pair-head">
      <span class="score-hint" role="status"></span>
      <button class="subtle" data-action="guide">${icon('guide', 17)} Scoring guide</button>
    </div>
    <div class="answers">${card(row, 0)}${card(row, 1)}</div>
    <div id="note-box" ${openNote ? '' : 'hidden'}>
      <label for="note">Reviewer note</label><textarea id="note" autocomplete="off" spellcheck="false" rows="3" maxlength="3000" placeholder="What influenced your scores?">${esc(row.note)}</textarea>
    </div>
    <div class="flex bottom">
      <button class="subtle" data-action="note" aria-controls="note-box" aria-expanded="${openNote}">${icon('note')}<span>${openNote ? 'Hide note' : row.note ? 'View note' : 'Add note'}</span></button>
      <div class="tools">
        <button class="subtle" data-action="skip">Skip</button>
        <button class="button primary" data-action="advance"></button>
      </div>
    </div>
    <div class="validation" role="alert" id="score-error"></div>`
}
function updateActions() {
  const all = complete(active)
  const missing = current().scores.filter(score => score === null).length
  const hint = main.querySelector('.score-hint')
  hint.classList.toggle('ready', !missing)
  hint.textContent = missing === 2 ? 'Score both responses' : missing === 1
    ? 'Score response ' + (current().scores[0] === null ? 'A' : 'B')
    : all ? 'All pairs scored' : 'Both responses scored'
  const advance = main.querySelector('[data-action="advance"]')
  advance.innerHTML = (all ? 'Review results' : 'Save & next') + icon('arrow')
  main.querySelector('[data-action="skip"]').hidden = reviewed(current()) || active.rows.length === 1
}
function render(scroll = true) {
  header()
  refreshNav(true)
  main.innerHTML = showingReport ? report() : review()
  if (!showingReport) updateActions()
  if (scroll) {
    window.scrollTo(0, 0)
    main.focus({ preventScroll: true })
  }
}
function go(index) {
  if (!Number.isInteger(index) || index < 0 || index >= active.rows.length) return
  if (modal.open) modal.close()
  if (active.revealed) {
    reportFilter = 'All'
    showingReport = true
    render()
    const item = el('result-' + index)
    item.open = true
    item.scrollIntoView({ block: 'center' })
    return
  }
  active.current = index
  showingReport = false
  openNote = false
  save()
  render()
}
function score(i, n) {
  if (active.revealed || showingReport || ![0, 1].includes(i) || ![0, 1, 2].includes(n)) return
  current().scores[i] = n
  for (const btn of main.querySelectorAll('[data-rate]')) {
    const [side, level] = btn.dataset.rate.split('-').map(Number)
    btn.setAttribute('aria-pressed', current().scores[side] === level)
  }
  el('score-error').textContent = ''
  save()
  refreshNav()
  updateActions()
}
function advance(skip = false) {
  if (!skip && !reviewed(current())) {
    el('score-error').textContent = 'Choose a score for both responses before continuing.'
    main.querySelector(`[data-rate="${current().scores.indexOf(null)}-0"]`).focus()
    return
  }
  if (complete(active)) return showResults()
  for (let offset = 1; offset < active.rows.length; offset++) {
    const i = (active.current + offset) % active.rows.length
    if (!reviewed(active.rows[i])) return go(i)
  }
  if (skip) go((active.current + 1) % active.rows.length)
}

function transitions(rows) {
  const all = breakdown(rows)
  const clean = breakdown(rows.filter(row => !row.flagged))
  const pointChange = n => (n > 0 ? '+' : '') + n.toFixed(1) + ' pp'
  const sensitivity = all.size === clean.size ? '' :
    clean.size ? ' Without flagged pairs, the change is ' + pointChange(clean.delta) + ' across ' + clean.size + ' pairs.' :
    ' All pairs are flagged.'
  return `<div class="transitions">
    <h3>Where scores moved</h3>
    <p>${all.gained} gained a pass · ${all.lost} lost a pass · ${pointChange(all.delta)} overall.${sensitivity}</p>
    <table><caption>Counts by old and new score · pp means percentage points</caption>
      <thead><tr><th scope="col">Old ↓ / New →</th>${levels.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead>
      <tbody>${all.counts.map((counts,i)=>`<tr><th scope="row">${levels[i]}</th>${counts.map((n,j)=>
        `<td class="${n && j!==i ? (j>i?'better':'worse'):''}">${n}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`
}

function report() {
  const rows = active.rows,
    stats = outcomes.map((label) => rows.filter((r) => result(r).outcome === label).length)
  const pass = (side) => Math.round((100 * rows.filter((r) => result(r)[side] === 2).length) / rows.length)
  const filtered = rows
    .map((row, i) => ({ row, i }))
    .filter(
      ({ row }) =>
        reportFilter === 'All' ||
          transition(row) === reportFilter ||
        (reportFilter === 'Flagged' ? row.flagged : result(row).outcome === reportFilter),
    )
  const flagged = rows.filter((row) => row.flagged).length
  return `${queueOpener()}
    <div class="flex heading report-title">
      <h1>Results</h1>
      <div class="tools">
        <button class="button" data-action="print">${icon('print')} Print</button>
        <button class="button primary" data-action="export">${icon('download')} Export CSV</button>
      </div>
    </div>
    <section class="card summary">
      <h2>${esc(active.name)}</h2>
      <p>${rows.length} ${rows.length === 1 ? 'pair' : 'pairs'} reviewed · ${flagged} flagged · ${new Date(active.finished).toLocaleDateString()}</p>
      <div class="metrics">${[2, 1, 0].map((i) => `<div class="${outcomes[i]}"><b>${stats[i]}</b>${outcomes[i]}</div>`).join('')}</div>
      <div class="chart" aria-hidden="true">${[2, 1, 0].map(i => `<span class="${outcomes[i]}"></span>`.repeat(stats[i])).join('')}</div>
      <div class="passrate">Pass rate <strong>Old ${pass('oldScore')}%</strong>${icon('arrow', 16)}<strong>New ${pass('newScore')}%</strong></div>
      <p>Change compares scores from Fail to Partial to Pass. Only Pass counts toward the pass rate.</p>
      ${transitions(rows)}
    </section>
    <div class="flex report-heading"><h2>Pair breakdown</h2>
      <select aria-label="Filter results" id="results-filter">${['All', 'Improved', 'Unchanged', 'Regressed', 'Gained pass', 'Lost pass', 'Flagged'].map((label) => `<option value="${label}" ${reportFilter === label ? 'selected' : ''}>${label === 'All' ? 'All pairs' : label}</option>`).join('')}</select>
    </div>
    <div class="report-list">
      ${
        filtered
          .map(({ row, i }) => {
            const { oldScore, newScore, outcome } = result(row)
            return `<details class="card" id="result-${i}">
        <summary><span class="truncate">${i + 1}. ${esc(row.title)}</span>
        ${row.flagged ? '<span class="flag-icon" aria-label="Flagged">' + icon('flag', 15) + '</span>' : ''}
        <span class="score-text">${levels[oldScore]} ${icon('arrow', 14)} ${levels[newScore]}</span>
        <span class="pill ${outcome}">${outcome}</span>${icon('down', 16)}</summary>
        <div class="breakdown">
          <h3>Question</h3><p>${esc(row.question)}</p>
          <h3>Expected behavior</h3><p>${esc(row.expected)}</p>
          <div class="answers">
            <div><h3>Old · ${row.flip ? 'B' : 'A'} · ${levels[oldScore]}</h3><p>${esc(row.oldText)}</p></div>
            <div><h3>New · ${row.flip ? 'A' : 'B'} · ${levels[newScore]}</h3><p>${esc(row.newText)}</p></div>
          </div>
          ${row.note ? '<h3>Reviewer note</h3><p>' + esc(row.note) + '</p>' : ''}
        </div></details>`
          })
          .join('') || '<p class="empty">No pairs match this filter.</p>'
      }
    </div>
    <button class="button" data-action="duplicate">${icon('copy')} Start a fresh review</button>`
}

function popup(type, title, html) {
  dialogType = type
  modal.innerHTML = `<div class="flex modal-head"><h2 id="dialog-heading">${esc(title)}</h2>${action('close', 'Close', icon('x', 21))}</div>${html}`
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
function close() {
  modal.close()
}
modal.addEventListener('close', () => {
  if (modal.open) return
  importVersion++
  importRows = []
  manualRows = []
  runName = ''
  dialogType = ''
  modal.replaceChildren()
})
function showResults() {
  if (active.revealed) {
    showingReport = true
    reportFilter = 'All'
    render()
  } else if (complete(active)) {
    const flagged = active.rows.filter((r) => r.flagged).length
    popup(
      'reveal',
      'Reveal versions?',
      `
      <p>You’ve scored all ${active.rows.length} pairs${flagged ? ', including ' + flagged + ' flagged for review' : ''}. Revealing the old and new versions locks these scores. You can start a fresh review later.</p>
      <div class="modal-actions"><button class="button" data-action="close">Keep reviewing</button>
      <button class="button primary" data-action="reveal">Reveal results ${icon('arrow')}</button></div>`,
    )
  } else {
    const pending = active.rows.length - count(active)
    popup(
      'pending',
      'Finish the blind review',
      `
      <p>Score both responses in the remaining ${pending === 1 ? 'pair' : pending + ' pairs'} to reveal which version improved, stayed the same or regressed.</p>
      <progress value="${count(active)}" max="${active.rows.length}"></progress>
      <div class="modal-actions"><button class="button primary" data-action="resume">Go to first unscored pair ${icon('arrow')}</button></div>`,
    )
  }
}
function activate(run) {
  searchText = ''
  active = run
  filter = reportFilter = 'All'
  showingReport = active.revealed
  openNote = false
  close()
  save()
  render()
}
function library() {
  popup(
    'library',
    'Evaluations',
    `
    <div class="runs">${runs
      .map(
        (run, i) => `<div class="run">
      <button data-run="${i}" class="run-link">${icon('folder', 21)}<span class="truncate">${esc(run.name)}
      <small>${run.revealed ? 'Results ready' : count(run) + ' of ' + run.rows.length + ' reviewed'} · ${new Date(run.date).toLocaleDateString()}</small></span>
      ${active === run ? icon('check') : ''}</button>
      ${action('delete-' + i, 'Delete ' + run.name, icon('trash', 17))}</div>`,
      )
      .join('')}
    </div>
    <div class="modal-actions"><button class="button primary" data-action="new">${icon('add')} New evaluation</button></div>`,
  )
}
function guide() {
  popup(
    'guide',
    'Scoring guide',
    `
    <p>Compare each response with the expected behavior. The old and new answers switch sides randomly for each question.</p>
    <div class="guide">${[
      'Incorrect, misleading, or misses the core request.',
      'Useful, but missing a required detail or step.',
      'Correct and meets every stated requirement.',
    ]
      .map(
        (label, i) => `
      <div><b class="${levels[i]}">${statusIcon(i)} ${levels[i]}</b><span>${label}</span></div>`,
      )
      .join('')}</div>
    <p>Both responses can receive the same score. Flag uncertain pairs to revisit them before you reveal the results.</p>
    <div class="modal-actions"><button class="button primary" data-action="close">Got it</button></div>`,
  )
}
function shortcuts() {
  popup(
    'shortcuts',
    'Keyboard shortcuts',
    `<div class="keys">${[
      ['Score A · Fail, Partial, Pass', ['1', '2', '3']],
      ['Score B · Fail, Partial, Pass', ['J', 'K', 'L']],
      ['Flag or unflag', ['F']],
      ['Add a note', ['N']],
      ['Search questions', ['/']],
      ['Previous or next pair', ['←', '→']],
      ['Save & next', ['Enter']],
      ['Show shortcuts', ['?']],
      ['Close dialog', ['Esc']],
    ]
      .map(
        ([label, keys]) =>
          `<div>${label}<span>${keys.map((k) => '<kbd>' + k + '</kbd>').join('')}</span></div>`,
      )
      .join('')}</div>
  <p>Review shortcuts pause while you type or use a dialog.</p>`,
  )
}
const temporaryLink = '<a class="temporary" href="?temporary" target="_blank" rel="noopener noreferrer">Open a temporary workspace</a>'
function privacy() {
  popup(
    'privacy',
    'Your local workspace',
    `
    ${temporary || storageIssue
      ? '<p>New changes stay in this tab only. Export your results before reloading or closing the tab.</p>'
      : '<p>Reviews are saved in this browser profile. Other people using this profile and other pages on the same origin can read saved reviews. Clearing site data removes them.</p>' + temporaryLink}
    <p>Use non-sensitive examples. Blind review hides version labels on screen only. Exports include both answers and your notes.</p>
    <p>Use the evaluation menu in the header to reopen or delete reviews. Export a CSV to keep a copy of your completed results.</p>
    <div class="modal-actions"><button class="button" data-action="library">Manage evaluations</button></div>`,
  )
}

function download(name, contents) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob(['\uFEFF', contents], { type: 'text/csv;charset=utf-8' }))
  link.download = name
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 5000)
}

function newRun() {
  inputMode = 'CSV'
  runName = ''
  importRows = []
  manualRows = [fields.map(() => '')]
  editIndex = 0
  editor()
}
function editor() {
  const manual = inputMode === 'Manual'
  popup(
    'editor',
    'New evaluation',
    `
    <label for="run-name">Evaluation name</label>
    <input id="run-name" maxlength="80" autocomplete="off" placeholder="e.g. Help desk v2" value="${esc(runName)}">
    <div class="tabs">
      <button data-action="csv-mode" aria-pressed="${!manual}">Import CSV</button>
      <button data-action="manual-mode" aria-pressed="${manual}">Enter manually</button>
    </div>
    ${
      manual
        ? `
      <div class="flex edit-nav"><span>Pair ${editIndex + 1} of ${manualRows.length}</span>
      ${action('remove-pair', 'Remove pair', icon('trash', 16), manualRows.length === 1 ? 'disabled' : '')}
      ${action('prev-pair', 'Previous input pair', icon('left'), !editIndex ? 'disabled' : '')}
      ${action('next-pair', 'Next input pair', icon('right'), editIndex === manualRows.length - 1 ? 'disabled' : '')}
      <button class="subtle" data-action="add-pair">${icon('add')}Add pair</button></div>
      ${fields
        .map(
          (f, i) => `<label for="field-${i}">${f}${i ? '' : ' (optional)'}</label>
        <textarea id="field-${i}" autocomplete="off" spellcheck="false" data-field="${i}" rows="${i < 2 ? 1 : 2}" maxlength="${i ? 20000 : 80}">${esc(manualRows[editIndex][i])}</textarea>`,
        )
        .join('')}`
        : `
      <p>Include one pair per row with columns for Question, Expected behavior, Old answer and New answer. Title is optional.</p>
      <label id="drop" for="file">${icon('upload', 26)}<b>${importRows.length ? importRows.length + ' pairs ready · Choose another file' : 'Drop a CSV here or choose a file'}</b><span>Up to 250 pairs · 1 MB</span>
      <input id="file" type="file" accept=".csv,text/csv"></label>
      <button class="subtle template" data-action="template">${icon('download', 16)} Download CSV template</button>`
    }
    <div class="validation" id="form-error" role="alert"></div>
    <div class="modal-actions">
      <button class="button" data-action="close">Cancel</button>
      <button class="button primary" data-action="start">Start review ${icon('arrow')}</button>
    </div>
    <small class="local">${icon('shield', 16)} ${temporary || storageIssue ? 'In memory only. Export before closing.' : 'Saved in this browser profile. Use non-sensitive examples.'}</small>
    ${temporary || storageIssue ? '' : temporaryLink}`,
  )
}
async function importCSV(file) {
  if (!file) return
  const version = ++importVersion
  const currentImport = () => modal.open && version === importVersion && area === el('drop')
  const area = el('drop'),
    start = modal.querySelector('[data-action="start"]')
  importRows = []
  start.disabled = true
  try {
    if (file.size > 1000000) throw Error('File too large. Use a CSV up to 1 MB.')
    const bytes = await file.arrayBuffer()
    if (!currentImport()) return
    let text
    try {
      text = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    } catch {
      throw Error('Save the file as a UTF-8 CSV and try again.')
    }
    importRows = parseCSV(text)
    area.querySelector('b').textContent =
      importRows.length + ' ' + (importRows.length === 1 ? 'pair' : 'pairs') + ' ready · ' + file.name
    if (!runName.trim()) el('run-name').value = runName = file.name.replace(/\.csv$/i, '').slice(0, 80)
    el('form-error').textContent = ''
  } catch (error) {
    if (!currentImport()) return
    area.querySelector('b').textContent = 'Choose another CSV'
    el('form-error').textContent = error.message
  } finally {
    if (currentImport()) start.disabled = false
  }
}
function startReview() {
  try {
    if (!runName.trim()) {
      el('run-name').focus()
      throw Error('Give this evaluation a name.')
    }
    if (inputMode === 'CSV' && !importRows.length) throw Error('Choose a valid CSV before starting.')
    const rows = validateRows(inputMode === 'CSV' ? importRows : manualRows)
    const run = evaluation(runName.trim(), rows)
    runs.unshift(run)
    activate(run)
  } catch (error) {
    el('form-error').textContent = error.message
  }
}

const commands = {
  shortcuts,
  library,
  guide,
  privacy,
  close,
  new: newRun,
  start: startReview,
  results: showResults,
  queue: () => popup('queue', 'Review queue', navigation()),
  'reset-filter': () => setFilter('All'),
  prev: () => go(active.current - 1),
  next: () => go(active.current + 1),
  advance: () => advance(),
  skip: () => advance(true),
  resume: () => {
    searchText = ''
    filter = 'All'
    go(active.rows.findIndex((row) => !reviewed(row)))
  },
  flag: () => {
    const row = current()
    row.flagged = !row.flagged
    const btn = main.querySelector('[data-action="flag"]')
    btn.setAttribute('aria-pressed', row.flagged)
    btn.setAttribute('aria-label', row.flagged ? 'Flagged' : 'Flag')
    btn.querySelector('span').textContent = row.flagged ? 'Flagged' : 'Flag'
    save()
    refreshNav()
  },
  note: () => {
    openNote = !openNote
    el('note-box').hidden = !openNote
    const btn = main.querySelector('[data-action="note"]')
    btn.querySelector('span').textContent = openNote
      ? 'Hide note'
      : current().note
        ? 'View note'
        : 'Add note'
    btn.setAttribute('aria-expanded', openNote)
    if (openNote) el('note').focus()
  },
  reveal: () => {
    if (!complete(active)) return
    active.revealed = true
    active.finished = Date.now()
    activate(active)
  },
  export: () =>
    download(active.name.replace(/[^a-zA-Z0-9 _-]/g, '_') + ' - results.csv', reportCSV(active)),
  print: () => {
    reportFilter = 'All'
    render()
    window.print()
  },
  duplicate: () => {
    const run = evaluation(
      active.name + ' (copy)',
      active.rows.map((row) => [row.title, row.question, row.expected, row.oldText, row.newText]),
      active.sample,
    )
    runs.unshift(run)
    activate(run)
  },
  template: () => download('TallyVeil template.csv', csvFile([fields, examples[0]])),
  'csv-mode': () => {
    inputMode = 'CSV'
    editor()
  },
  'manual-mode': () => {
    inputMode = 'Manual'
    editor()
  },
  'prev-pair': () => {
    editIndex--
    editor()
  },
  'next-pair': () => {
    editIndex++
    editor()
  },
  'add-pair': () => {
    if (manualRows.length >= 250) {
      el('form-error').textContent = 'Maximum of 250 pairs per evaluation.'
      return
    }
    manualRows.push(fields.map(() => ''))
    editIndex = manualRows.length - 1
    editor()
    el('field-0').focus()
  },
  'remove-pair': () => {
    manualRows.splice(editIndex, 1)
    editIndex = Math.max(0, editIndex - 1)
    editor()
  },
}

function setFilter(value) {
  filter = value
  refreshNav()
  if (modal.open && dialogType === 'queue') commands.queue()
}
document.addEventListener('click', async (event) => {
  const btn = event.target.closest('button')
  if (!btn || btn.disabled) return
  const { action: name, rate, go: index, run } = btn.dataset
  if (rate) return score(...rate.split('-').map(Number))
  if (index != null) return go(Number(index))
  if (run != null) return activate(runs[Number(run)])
  if (!name) return
  if (name.startsWith('copy-')) {
    const question = name === 'copy-question'
    const text = question ? current().question : answer(current(), Number(name.slice(5)))
    try {
      await navigator.clipboard.writeText(text)
      notify(question ? 'Prompt copied' : 'Response copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(btn.closest('.card').querySelector('p'))
      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
      notify('Text selected. Use Copy.')
    }
  } else if (name.startsWith('delete-')) {
    const i = Number(name.slice(7))
    popup(
      'delete',
      'Delete evaluation?',
      `<p>This removes “${esc(runs[i].name)}” and its scores from this browser. This can’t be undone.</p>
      <div class="modal-actions"><button class="button" data-action="library">Cancel</button><button class="button danger" data-action="confirm-${i}">Delete</button></div>`,
    )
  } else if (name.startsWith('confirm-')) {
    const [removed] = runs.splice(Number(name.slice(8)), 1)
    if (!runs.length) runs.push(evaluation('Campus assistant', examples, true))
    activate(active === removed ? runs[0] : active)
    notify('Evaluation removed')
  } else if (Object.hasOwn(commands, name)) commands[name]()
})

document.addEventListener('input', ({ target }) => {
  if (target.matches('.queue-search')) {
    searchText = target.value
    document.querySelectorAll('.queue-search').forEach(field => {
      if (field !== target) field.value = searchText
    })
    document.querySelectorAll('.queue-list').forEach(list => {
      list.innerHTML = queueItems()
      list.scrollTop = 0
    })
    return
  }
  if (target.id === 'note') {
    const hadNote = Boolean(current().note)
    current().note = target.value
    if (hadNote !== Boolean(current().note)) refreshNav()
    save()
  }
  if (target.id === 'run-name') runName = target.value
  if (target.dataset.field != null) manualRows[editIndex][Number(target.dataset.field)] = target.value
})
document.addEventListener('change', ({ target }) => {
  if (target.matches('.queue-filter')) setFilter(target.value)
  if (target.id === 'results-filter') {
    reportFilter = target.value
    main.innerHTML = report()
    el('results-filter').focus({ preventScroll: true })
  }
  if (target.id === 'file') importCSV(target.files[0])
})
for (const type of ['dragover', 'drop', 'dragleave']) {
  modal.addEventListener(type, (event) => {
    if (!el('drop')) return
    event.preventDefault()
    el('drop').classList.toggle('dragging', type === 'dragover')
    if (type === 'drop') importCSV(event.dataTransfer.files[0])
  })
}
modal.addEventListener('click', (event) => {
  if (event.target === modal && dialogType !== 'editor') {
    const r = modal.getBoundingClientRect()
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      close()
  }
})
document.addEventListener('keydown', (event) => {
  if (event.target.matches('.queue-search') && event.key === 'Enter' && !event.isComposing) {
    event.preventDefault()
    const match = entries()[0]
    if (match) go(match.i)
    return
  }
  if (
    modal.open ||
    event.altKey ||
    event.metaKey ||
    event.ctrlKey ||
    event.repeat ||
    event.target.matches('textarea,input,select,[contenteditable]')
  )
    return
  const k = event.key.toLowerCase()
  if (k === '/' && (!modal.open || dialogType === 'queue')) {
    event.preventDefault()
    if (!queue.offsetWidth) commands.queue()
    ;(modal.open ? modal : queue).querySelector('.queue-search').select()
    return
  }
  if (k === '?') return shortcuts()
  if (showingReport) return
  if ('123jkl'.includes(k) && k.length === 1) {
    event.preventDefault()
    const pos = '123jkl'.indexOf(k)
    score(pos < 3 ? 0 : 1, pos % 3)
    main.focus({ preventScroll: true })
    return
  }
  if (k === 'enter' && event.target.closest('button,a,summary')) return
  const name = { f: 'flag', n: 'note', arrowleft: 'prev', arrowright: 'next', enter: 'advance' }[k]
  if (name) {
    event.preventDefault()
    commands[name]()
  }
})
// Refresh other tabs when a score or the active workspace changes in this browser.
window.addEventListener('storage', (event) => {
  if (temporary || storageIssue || (event.key !== key && event.key !== null)) return
  let updated
  try {
    if (event.storageArea !== localStorage) return
    const raw = localStorage.getItem(key)
    if (raw === null) {
      searchText = ''
      active = evaluation('Campus assistant', examples, true)
      runs = [active]
      showingReport = openNote = false
      filter = reportFilter = 'All'
      if (modal.open) modal.close()
      render(false)
      return
    }
    updated = readWorkspace(raw)
  } catch {
    storageIssue = invalidData
    updateStorageStatus()
    return
  }
  const open = updated.runs.find((run) => run.id === active.id)
  const previous = current()
  runs = updated.runs
  if (open && !open.revealed) {
    open.current = Math.min(active.current, open.rows.length - 1)
  }
  active = open || runs[0]
  showingReport = active.revealed
  if (modal.open && dialogType !== 'editor') modal.close()
  const noteFocused = open && !showingReport && document.activeElement === el('note')
  const caret = noteFocused && el('note').selectionStart
  openNote = Boolean(open && !showingReport && openNote)
  render(false)
  if (noteFocused && previous.note === current().note) {
    el('note').focus({ preventScroll: true })
    el('note').setSelectionRange(caret, caret)
  }
})
save()
render(false)
if (temporary) newRun()
