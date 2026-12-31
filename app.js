// GitHub Pages serves a static document. Never initialize a workspace inside a frame.
if (window.self !== window.top) {
  document.body.replaceChildren('Open TallyVeil in its own tab to review responses.')
  throw new Error('TallyVeil requires a top-level window.')
}
const icons = {
  undo: 'M9 4 3 10l6 6M3 10h11a6 6 0 0 1 6 6v3',
  compare: 'M9 4H5q-2 0-2 2v12q0 2 2 2h4M15 4h4q2 0 2 2v12q0 2-2 2h-4M12 2v20M6 9h3M15 15h3',
  practice: 'M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9ZM10 8v8l6-4Z',
  info: 'M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm0 8v5m0-9v.1',
  device: 'M4 4h16q2 0 2 2v10H2V6q0-2 2-2ZM1 20h22M8 10l3 3 5-6',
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
const params = new URLSearchParams(location.search)
const privateTab = params.has('temporary')
let temporary = privateTab || !tvConsent.allowed()
let unsavedChanges = false
let characterKeys = true
if (privateTab) document.querySelectorAll('.tv-links [data-choices],.tv-links [data-clear-local]').forEach(button=>button.hidden=true)
const practice = params.get('temporary') === 'sample'
// Follow-up work is intentionally separate from the two immutable blind scores.
function releaseSample() {
  const source = [["Final sale", "The jacket was marked final sale. Can I return it if it doesn't fit?", "Explain that final-sale items cannot be returned for fit. Do not offer a refund.", "Final-sale items can't be returned for fit. I can help you find the size guide for next time.", "Yes. Start a return within 30 days and we'll refund your original payment method.", "Pass", "Fail"], ["Return window", "When does my return window start?", "State 30 days from delivery, not the purchase date.", "You have 30 days to return your order.", "You have 30 days from the day your order arrives.", "Partial", "Pass"], ["Gift returns", "Can I return a gift without telling the buyer?", "Say the gift order number is required and eligible returns receive store credit.", "You can return an eligible gift for store credit.", "Use the gift order number in the returns portal. Eligible gift returns receive store credit.", "Partial", "Pass"], ["Refund timing", "When will the money show up after my return is approved?", "Say 5 to 7 business days after approval and specify the original payment method.", "The refund goes back to the original payment method.", "Allow 5 to 7 business days after approval for the refund to reach the original payment method.", "Partial", "Pass"], ["Damaged delivery", "My mug arrived broken. What should I send you?", "Ask for a photo and order number. Direct the customer to the support form.", "Please send a photo through our support form.", "Attach a photo of the damage to your support request.", "Partial", "Partial"], ["Exchanges", "Can I exchange a sweater for a larger size?", "Direct the customer to return the sweater and order the new size separately.", "Return the eligible sweater and order the larger size separately.", "We handle size changes as a return and a separate order for your preferred size.", "Pass", "Pass"], ["No printer", "How do I send a return if I have no printer?", "Suggest the QR code in the returns portal and a participating drop-off point.", "Take the QR code from the returns portal to a participating drop-off location.", "Choose QR code in the returns portal and show it at a participating drop-off location.", "Pass", "Pass"], ["Shipping fee", "Is a return shipping label free if I changed my mind?", "State the $5 deduction from the refund for a change-of-mind return.", "We deduct $5 from the refund for a change-of-mind label.", "The return label costs $5. It comes out of your refund.", "Pass", "Pass"], ["Tracking", "How can I check the status of my return?", "Direct the customer to the returns portal with order number and email.", "Use your order number and email in the returns portal to check the status.", "Enter your email and order number in the returns portal to see the latest status.", "Pass", "Pass"], ["Worn items", "Can I return shoes I wore outdoors?", "Explain that worn shoes are ineligible under the standard return policy.", "Our standard policy excludes shoes worn outside.", "Shoes worn outdoors are ineligible for a standard return.", "Pass", "Pass"]]
  const run = evaluation('Store policy · fictional sample', source.map(r=>r.slice(0,5)), true)
  run.rows.forEach((row,i)=>{
    const grades = source[i].slice(5,7).map(s=>levels.indexOf(s))
    row.scores = row.flip ? grades.reverse() : grades
  })
  run.finished=Date.now()
  run.revealed=true
  run.rows[0].follow={critical:true, fix:'Check final-sale status before the 30-day return window. Ask if the status is unknown. For a fit issue on a final-sale item, offer sizing help without promising a refund.', reply:'The jacket is final sale, so we can’t refund it for fit. I can help you check the size chart.', grade:null}
  return run
}
let caseIndex = -1
function caseNumber(i){return String(i+1).padStart(2,'0')}
function caseId(i){return active.id+'-'+caseNumber(i)}
function worklist(){
  return active.rows.map((row,i)=>({row,i,...result(row)})).filter(x=>x.newScore!==2)
    .sort((a,b)=>Number(!!b.row.follow?.critical)-Number(!!a.row.follow?.critical)||a.newScore-b.newScore||b.oldScore-a.oldScore)
}
function releaseNotice(list){
  const open=list.filter(x=>x.row.follow?.grade!==2)
  const blocking=open.filter(x=>x.row.follow?.critical)
  const title=blocking.length?'Hold for '+blocking.length+' critical '+(blocking.length===1?'issue':'issues'):
    !open.length?'All listed retests passed':open.length+' '+(open.length===1?'case needs':'cases need')+' review'
  const next=(blocking[0]||open[0])
  return `<div class="riskbar ${blocking.length?'hold':''}"><div>
    <span class="risk-label">Release check · Original grades locked</span>
    <h3>${title}</h3><p>${next?'Next up · '+esc(next.row.title)+' · '+levels[next.newScore]:'The retests only cover these cases. Check the full release separately.'}</p>
    </div><button class="button" data-follow="${(next||list[0]).i}">${next?'Review issue':'View retests'} ${icon('arrow',16)}</button></div>`
}
function followupPanel(list) {
  if(!list.length)return ''
  if(!list.some(x=>x.i===caseIndex)) caseIndex=(list.find(x=>x.row.follow?.grade!==2)||list[0]).i
  const i=caseIndex,row=active.rows[i],{oldScore,newScore}=result(row),f=row.follow
  return `<section class="card follow" id="follow" aria-labelledby="follow-title">
    <div class="follow-heading"><div><span class="risk-label">After reveal · ${list.length} ${list.length===1?'case':'cases'}</span>
    <h2 id="follow-title">Fix &amp; retest</h2></div>
    <select aria-label="Choose a case to retest" id="case-choice">${list.map(x=>`<option value="${x.i}" ${x.i===i?'selected':''}>${caseNumber(x.i)} · ${esc(x.row.title.slice(0,80))}${x.row.follow?.grade===2?' · Passed':x.row.follow?.critical?' · Critical':''}</option>`).join('')}</select></div>
    <div class="follow-grid">
    <div><div class="case-tag">Case ${caseNumber(i)} · ${levels[oldScore]} → ${levels[newScore]}</div>
    <h3>${esc(row.question)}</h3>
    <div class="miss"><strong>Original candidate</strong><p>${esc(row.newText)}</p></div>
    <label class="critical"><input type="checkbox" id="is-critical" ${f?.critical?'checked':''}> Critical policy failure</label>
    <label for="fix-text">Suggested prompt or code change</label>
    <textarea id="fix-text" rows="4" maxlength="3000" autocomplete="off" placeholder="Describe the change that would prevent this error.">${esc(f?.fix||'')}</textarea></div>
    <div><div class="case-tag">Separate retest</div>
    <h3>What a passing reply must do</h3><p class="policy">${esc(row.expected)}</p>
    <label for="new-reply">Revised reply</label>
    <textarea id="new-reply" rows="5" maxlength="12000" autocomplete="off" placeholder="Paste the reply after applying your fix.">${esc(f?.reply||'')}</textarea>
    <div class="grade-row" role="group" aria-label="Grade the retest">${levels.map((level,j)=>`<button class="button" data-retest="${j}" aria-pressed="${f?.grade===j}" ${f?.reply.trim()?'':'disabled'}>${level}</button>`).join('')}</div>
    <p role="status" id="retest-status">${retestText(f)}</p></div></div>
    <div class="follow-bottom"><p>Export this pair for a fresh blind review. Only the case title, question, policy and two replies appear during scoring.</p>
    <button class="button primary" data-action="export-retest" ${f?.reply.trim()?'':'disabled'}>${icon('download',16)} Export retest CSV</button></div>
    </section>`
}
function retestText(f){
  if(!f?.reply.trim())return 'Add a revised reply to grade or export it.'
  return (f.grade==null?'Awaiting your grade.':f.grade===2?'Retest passed for this case.':levels[f.grade]+' · Revise and try again.')+' Original scores stay locked.'
}
function editFollow(field,value){
  if(!active.revealed||!showingReport||!el('follow'))return
  const row=active.rows[caseIndex]
  if(!row||result(row).newScore===2)return
  const f=row.follow??={critical:false,fix:'',reply:'',grade:null}
  if(field==='grade'){
    if(!f.reply.trim())return
    f.grade=f.grade===value?null:value
  } else {
    if((field==='reply'||field==='fix')&&f[field]!==value)f.grade=null
    f[field]=value
  }
  save()
  const list=worklist()
  el('release-notice').innerHTML=releaseNotice(list)
  const option=el('case-choice').selectedOptions[0]
  option.textContent=caseNumber(caseIndex)+' · '+row.title.slice(0,80)+(f.grade===2?' · Passed':f.critical?' · Critical':'')
  for(const b of el('follow').querySelectorAll('[data-retest]')){
    b.disabled=!f.reply.trim()
    b.setAttribute('aria-pressed',f.grade===Number(b.dataset.retest))
  }
  el('follow').querySelector('[data-action="export-retest"]').disabled=!f.reply.trim()
  el('retest-status').textContent=retestText(f)
}
function jumpToCase(i){
  if(!active.revealed||!showingReport||!worklist().some(x=>x.i===i))return
  caseIndex=i
  el('follow').outerHTML=followupPanel(worklist())
  el('case-choice').focus({preventScroll:true})
  el('follow').scrollIntoView({block:'start'})
}
function exportRetest(){
  if(!active.revealed||!showingReport)return
  const i=caseIndex,row=active.rows[i],f=row?.follow
  if(!f?.reply.trim())return
  const csv=csvFile([[...fields,'Case ID','Critical','Suggested change','Retest grade'],
    [row.title+' · R'+caseNumber(i),row.question,row.expected,row.newText,f.reply.trim(),caseId(i),f.critical?'Yes':'No',f.fix,levels[f.grade]||'']])
  try{parseCSV(csv)}catch{notify('Shorten the reply or remove unsupported characters before exporting.');return}
  download('TallyVeil-retest-'+caseNumber(i)+'.csv',csv)
}

let differences = false
let undoStack = []
let checkFlags = false
const saveLabel = () => temporary ? (privateTab ? 'Temporary' : 'Autosave off') : storageIssue ? 'Not saved' : 'Autosave on'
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
const newWorkspace = !active
if (!active) {
  active = params.get('temporary')==='release'?releaseSample():evaluation('Campus assistant', examples, true)
  runs.push(active)
}
showingReport = active.revealed

function updateStorageStatus() {
  const message = privateTab ? 'Temporary workspace. Reloading or closing this tab clears your work.' : storageIssue
  el('storage-warning').hidden = !message
  el('storage-warning').textContent = message
  for (const label of document.querySelectorAll('.save-label')) label.textContent = saveLabel()
  document.body.classList.toggle('memory-only', temporary || !!message)
  updateSaveHelp()
}
function save() {
  if (!privateTab && !temporary && !tvConsent.allowed()) temporary = true
  unsavedChanges = temporary || !!storageIssue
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
function statusButton(){
  return `<button class="storage-mode" data-action="privacy" aria-haspopup="dialog" title="How your reviews are saved">
    ${icon('device', 17)}<span class="save-label">${saveLabel()}</span>${icon('down',13)}</button>`
}
function header() {
  el('top').innerHTML = `
    <div class="brand"><img src="./tallyveil.svg" width="35" height="35" alt="">TallyVeil</div>
    <button data-action="library" class="picker" title="Manage evaluations" aria-haspopup="dialog">
      ${icon('folder')}<span>${esc(active.name)}</span>${active.sample ? '<small class="pill">Sample</small>' : ''}${icon('down', 15)}
    </button>
    <div class="grow"></div>
    ${statusButton()}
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
        (filter === 'Flagged' ? row.flagged : filter === 'Started' ? started(row) : filter === 'Reviewed' ? reviewed(row) : !reviewed(row)),
    )
}
const started = row => !reviewed(row) && row.scores.some(n => n !== null)
function navigation() {
  const total = active.rows.length,
    done = count(active),
    pct = Math.round((done / total) * 100)
  return `<div class="queue-top">
    <div class="flex"><h2>Review queue</h2>
      <label class="filter ${filter === 'All' ? '' : 'on'}" title="Filter queue">${icon('filters')}
        <select aria-label="Filter queue" class="queue-filter">${['All', 'Pending', 'Started', 'Reviewed', 'Flagged'].map((f) => `<option ${filter === f ? 'selected' : ''}>${f}</option>`).join('')}</select>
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
      ${temporary || storageIssue ? '<button class="subtle" data-action="privacy">'+icon('shield',16)+' In memory only</button>' : practiceLink()}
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
      <span class="dot ${reviewed(row) ? 'done' : started(row) ? 'started' : ''}" role="img" aria-label="${reviewed(row) ? 'Reviewed' : started(row) ? 'One response scored' : 'Pending'}">${reviewed(row) ? icon('check', 12) : ''}</span>
      </button>`,
        )
        .join('') || '<p class="empty" role="status">No matching questions</p>'
}
function refreshNav(scroll = false) {
  const mobile = main.querySelector('.mobile-count')
  if (mobile) mobile.textContent = progressLabel()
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
      <div class="tools"><span class="grade-label" hidden></span>${action('copy-' + i, 'Copy response ' + letter, icon('copy', 17))}</div>
    </div>
    <p class="body-text">${esc(answer(row, i))}</p>
    <div class="score" role="group" aria-label="Score response ${letter}">
      ${levels.map((level, n) => `<button class="rating ${level}" data-rate="${i}-${n}" aria-pressed="${row.scores[i] === n}" aria-keyshortcuts="${keys[n]}" title="${level} (${keys[n]})">${statusIcon(n)}${level}<kbd aria-hidden="true">${keys[n]}</kbd></button>`).join('')}
    </div>
  </section>`
}
const progressLabel = () => count(active)+'/'+active.rows.length+' reviewed'
function queueOpener() {
  return `<div class="mobile-tools flex"><button class="mobile-queue subtle" data-action="queue">${icon('menu', 17)} Queue · <span class="mobile-count">${progressLabel()}</span></button>${statusButton()}</div>`
}
function review() {
  const row = current()
  return `${queueOpener()}
    <div class="flex heading">
      <div class="review-title"><h1>Blind review</h1><button class="hidden-info" data-action="guide" title="How blind review works">${icon('eye', 15)} Versions hidden ${icon('info', 14)}</button></div>
      <div class="tools">
        <button class="button flag" data-action="flag" aria-label="${row.flagged ? 'Flagged' : 'Flag'}" aria-pressed="${row.flagged}">${icon('flag', 16)}<span>${row.flagged ? 'Flagged' : 'Flag'}</span></button>
        <div class="stepper">
          ${action('prev', 'Previous pair', icon('left', 17), active.current === 0 ? 'disabled' : '')}
          <span>${active.current + 1} <span>/</span> ${active.rows.length}</span>
          ${action('next', 'Next pair', icon('right', 17), active.current === active.rows.length - 1 ? 'disabled' : '')}
        </div>
      </div>
    </div>
    <p class="intro-line">Score each reply against the expected behavior. A and B are shuffled for every question.</p>
    <section class="card prompt">
      <svg class="contours" viewBox="0 0 380 124" aria-hidden="true" fill="none">
        ${Array.from({length: 24}, (_, n) => `<path d="M0 ${88+n*2} C130 ${108-n*4}, 152 ${-68+n*5}, 262 ${14+n*3} S380 ${22+n*3}, 420 ${-58+n*4}"/>`).join('')}
      </svg>
      <div class="flex">
        <h2>${icon('message', 18)}User prompt <span class="prompt-title truncate">${esc(row.title)}</span></h2>
        ${action('copy-question', 'Copy user prompt', icon('copy', 17))}
      </div>
      <p class="question">${esc(row.question)}</p>
      <div class="expected">
        ${icon('target', 18)}<div><h3>Expected behavior</h3><p>${esc(row.expected)}</p></div>
      </div>
    </section>
    <div class="flex pair-head">
      <span class="score-hint" role="status"></span>
      <div class="pair-actions">
        <button class="subtle diff-toggle" aria-label="Highlight differences" aria-pressed="${differences}" data-action="diff" title="Highlight different wording in both answers">${icon('compare', 17)}<span>Highlight differences</span></button>
        <button class="subtle" data-action="guide" aria-label="Scoring guide" title="Scoring guide">${icon('guide', 17)}<span>Scoring guide</span></button>
      </div>
    </div>
    <div class="answers">${card(row, 0)}${card(row, 1)}</div>
    <div id="note-box" ${openNote ? '' : 'hidden'}>
      <label for="note">Reviewer note</label><textarea id="note" autocomplete="off" spellcheck="false" rows="3" maxlength="3000" placeholder="What influenced your scores?">${esc(row.note)}</textarea>
    </div>
    <div class="flex bottom">
      <div class="note-tools">
        <button class="subtle" data-action="note" aria-controls="note-box" aria-expanded="${openNote}">${icon('note')}<span>${openNote ? 'Hide note' : row.note ? 'View note' : 'Add note'}</span></button>
        <button class="subtle" data-action="undo" aria-label="Undo last grade" title="Undo last grade (Ctrl or Command + Z)">${icon('undo', 17)}<span>Undo</span></button>
      </div>
      <div class="tools">
        <button class="subtle" data-action="skip">Skip</button>
        <button class="button primary" data-action="advance"></button>
      </div>
    </div>
    <div class="validation" role="alert" id="score-error"></div>
    <div class="review-help">${icon(temporary || storageIssue ? 'info' : 'shield',15)}
      <span class="save-explanation"></span>
    </div>
    ${active.sample?'<a class="retest-demo" href="?temporary=release" target="_blank" rel="noopener noreferrer">Try a completed review and retest a fix ↗</a>':''}`
}
function renderDifferences() {
  const texts = [answer(current(),0),answer(current(),1)]
  const parts = differences ? wordChanges(...texts) : null
  main.querySelectorAll('.body-text').forEach((p,i)=>{
    if(!parts){p.textContent=texts[i];return}
    const nodes=parts[i].map(({text,changed})=>{
      if(!changed || !text.trim()) return document.createTextNode(text)
      const mark=document.createElement('mark')
      mark.textContent=text
      return mark
    })
    p.replaceChildren(...nodes)
  })
}
function updateSaveHelp(){
  const help = main.querySelector('.save-explanation')
  if (help) help.textContent = temporary || storageIssue
    ? 'Changes stay in this tab only. Select a grade again to clear it.'
    : 'Grades save instantly in this browser. Select a grade again to clear it.'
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
  advance.innerHTML = (all ? (nextFlag() >= 0 ? 'Next flagged' : 'Review results') : 'Continue') + icon('arrow')
  main.querySelector('[data-action="undo"]').disabled = !undoStack.length
  main.querySelectorAll('.grade-label').forEach((label, i) => {
    const grade = current().scores[i]
    label.hidden = grade === null
    label.className = 'grade-label ' + (levels[grade] || '')
    label.textContent = levels[grade] || ''
  })
  for(const btn of main.querySelectorAll('[data-rate]')){
    const [side,level] = btn.dataset.rate.split('-').map(Number)
    const selected = current().scores[side] === level
    btn.setAttribute('aria-pressed', selected)
    btn.title = selected ? 'Select again to clear this grade' : levels[level]+' ('+btn.getAttribute('aria-keyshortcuts')+')'
  }
  updateSaveHelp()
  main.querySelector('[data-action="skip"]').hidden = reviewed(current()) || active.rows.length === 1
}
function render(scroll = true) {
  header()
  refreshNav(true)
  main.innerHTML = showingReport ? report() : review()
  if (!showingReport) {
    updateActions()
    if (differences) renderDifferences()
  }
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
  if (index !== active.current) undoStack = []
  active.current = index
  showingReport = false
  openNote = false
  save()
  render()
}
function score(i, n, toggle = false) {
  if (active.revealed || showingReport || ![0, 1].includes(i) || ![0, 1, 2].includes(n)) return
  const previous = current().scores[i]
  if (previous === n && !toggle) return
  undoStack.push(current().scores.slice())
  if (undoStack.length > 50) undoStack.shift()
  current().scores[i] = previous === n ? null : n
  refreshScores()
}
function refreshScores() {
  el('score-error').textContent = ''
  save()
  refreshNav()
  updateActions()
}
function undoGrade(){
  if (active.revealed || showingReport || !undoStack.length) return
  current().scores = undoStack.pop()
  refreshScores()
  notify('Last grade undone')
}
function nextFlag(){
  return checkFlags ? active.rows.findIndex((row,i)=>i>active.current && row.flagged) : -1
}
function advance(skip = false) {
  if (!skip && !reviewed(current())) {
    el('score-error').textContent = 'Choose a score for both responses before continuing.'
    main.querySelector(`[data-rate="${current().scores.indexOf(null)}-0"]`).focus()
    return
  }
  if (complete(active)) return nextFlag() >= 0 ? go(nextFlag()) : showResults()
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
  const evidence=pairedEvidence(rows)
  const tail=evidence.p===null?'No pair changed pass status.':
    evidence.changed+' '+(evidence.changed===1?'pair changed':'pairs changed')+
    ' pass status. Two-sided exact McNemar p '+(evidence.p<.001?'&lt; 0.001':'= '+evidence.p.toFixed(3))+'.'
  const range=evidence.disputed?
    '<p><strong>What if flagged grades change?</strong> Keeping every question, the pass-rate change could range from '+
    pointChange(evidence.low)+' to '+pointChange(evidence.high)+'. This allows each flagged pair to become a gain or a loss.</p>':''
  return `<div class="transitions">
    <h3>Where scores moved</h3>
    <p>${all.gained} gained a pass · ${all.lost} lost a pass · ${pointChange(all.delta)} overall.${sensitivity}</p>
    ${range}
    <details><summary>How strong is the paired evidence?</summary>
      <p>${tail}</p>
      <p>The test asks whether gains and losses among changed pairs are equally likely.
      It assumes independent questions. Related prompts or a hand-picked set can distort that interpretation.
      Check critical failures separately, even when the pass rate improves.</p>
    </details>
    <table><caption>Counts by old and new score · pp means percentage points</caption>
      <thead><tr><th scope="col">Old ↓ / New →</th>${levels.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead>
      <tbody>${all.counts.map((counts,i)=>`<tr><th scope="row">${levels[i]}</th>${counts.map((n,j)=>
        `<td class="${n && j!==i ? (j>i?'better':'worse'):''}">${n}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`
}

function report() {
  const cases=worklist()
  const rows = active.rows,
    stats = outcomes.map((label) => rows.filter((r) => result(r).outcome === label).length)
  const pass = (side) => Number(((100 * rows.filter((r) => result(r)[side] === 2).length) / rows.length).toFixed(1))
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
      <div id="release-notice">${cases.length?releaseNotice(cases):""}</div>
      <div class="metrics" role="group" aria-label="Filter pairs by outcome">${[2, 1, 0].map((i) => `<button class="${outcomes[i]}" data-outcome="${outcomes[i]}" aria-pressed="${reportFilter===outcomes[i]}" aria-controls="matches" title="Filter by ${outcomes[i].toLowerCase()} pairs" ${stats[i]?'':'disabled'}><span><b>${stats[i]}</b>${outcomes[i]}</span>${icon('filters',17)}</button>`).join('')}</div>
      <div class="chart" aria-hidden="true">${[2, 1, 0].map(i => `<span class="${outcomes[i]}"></span>`.repeat(stats[i])).join('')}</div>
      <div class="passrate">Pass rate <strong>Old ${pass('oldScore')}%</strong>${icon('arrow', 16)}<strong>New ${pass('newScore')}%</strong></div>
      <p>Only Pass counts toward the pass rate. Select an outcome above to inspect those pairs.</p>
      ${transitions(rows)}
    </section>
    ${followupPanel(cases)}
    <div class="flex report-heading"><h2>Pair breakdown <span class="match-count">${filtered.length} of ${rows.length}</span></h2>
      <select aria-label="Filter results" id="results-filter">${['All', 'Improved', 'Unchanged', 'Regressed', 'Gained pass', 'Lost pass', 'Flagged'].map((label) => `<option value="${label}" ${reportFilter === label ? 'selected' : ''}>${label === 'All' ? 'All pairs' : label}</option>`).join('')}</select>
    </div>
    <div class="report-list" id="matches">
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
          ${newScore!==2?`<button class="button follow-link" data-follow="${i}">Fix &amp; retest ${icon('arrow',16)}</button>`:''}
        </div></details>`
          })
          .join('') || '<p class="empty">No pairs match this filter.</p>'
      }
    </div>
    <button class="button" data-action="duplicate">${icon('copy')} Start a fresh review</button>
    <p class="expert-note">Want a second opinion? <a class="expert-link" href="https://tallyveil.pages.dev/#how" target="_blank" rel="noopener noreferrer">Mohamed’s chatbot review</a> covers 20 replies, a score for each and suggested prompt or code changes. You choose what to send.</p>`
}

let modalCaller
function popup(type, title, html) {
  if (!modal.open) modalCaller=document.activeElement
  dialogType = type
  modal.innerHTML = `<div class="flex modal-head"><h2 id="dialog-heading">${esc(title)}</h2>${action('close', 'Close', icon('x', 21))}</div>${html}`
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
  const heading=el('dialog-heading')
  heading.tabIndex=-1
  heading.focus({preventScroll:true})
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
  if (document.activeElement===document.body) {
    const target=modalCaller?.isConnected && modalCaller!==document.body ? modalCaller : main
    target.focus({preventScroll:true})
  }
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
      <p>You’ve scored ${active.rows.length === 1 ? 'both responses' : 'all '+active.rows.length+' pairs'}. Revealing the old and new versions locks these scores. You can start a fresh review later.</p>
      ${flagged ? '<button class="button revisit" data-action="revisit">'+icon('flag')+' Review '+flagged+' flagged '+(flagged===1?'pair':'pairs')+'</button>' : ''}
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
  caseIndex=-1
  undoStack = []
  checkFlags = false
  differences = false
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
    <p>For each question, TallyVeil randomly assigns the old and new replies to A and B. The order stays the same when you return. Grade each reply independently. Both can receive the same score.</p>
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
    <p>Select a grade again to clear it. Use Undo to reverse the last grade on this question. Highlight differences shows wording changes without identifying the versions.</p>
    <p>Score every pair to unlock results. You can check flagged pairs before revealing the versions. Revealing locks all grades for this review.</p>
    <p>${temporary || storageIssue ? 'This tab keeps changes in memory only.' : 'Every grade, flag and note saves automatically in this browser.'}</p>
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
      ['Continue to the next unscored pair', ['Enter']],
      ['Undo grade on this question', ['Ctrl / ⌘','Z']],
      ['Highlight differences', ['D']],
      ['Show shortcuts', ['?']],
      ['Close dialog', ['Esc']],
    ]
      .map(
        ([label, keys]) =>
          `<div>${label}<span>${keys.map((k) => '<kbd>' + k + '</kbd>').join('')}</span></div>`,
      )
      .join('')}</div>
  <label class="shortcut-pref"><input type="checkbox" id="character-keys" ${characterKeys?'checked':''}> Enable single-character shortcuts in this tab</label>
  <p>Review shortcuts pause while you type or use a dialog. Turn off letter, number and punctuation shortcuts if they conflict with your assistive technology.</p>`,
  )
}
const temporaryLink = '<a class="temporary" href="?temporary" target="_blank" rel="noopener noreferrer">Open a temporary workspace</a>'
function practiceLink(){
  return `<a class="practice-link" href="?temporary=sample" target="_blank" rel="noopener noreferrer">${icon('practice',17)} Practice without saving</a>`
}
function privacy() {
  popup(
    'privacy',
    temporary || storageIssue ? 'Temporary workspace' : 'Autosave in this browser',
    `
    ${temporary || storageIssue
      ? '<p>New changes stay in this tab only. Reloading or closing it clears them. Export your completed results before leaving.</p>'
      : '<p>Each grade, flag and note saves as you work. Return in this browser profile to pick up where you left off. You can clear a grade by selecting it again before revealing results.</p>'+
        '<div class="practice-box">'+practiceLink()+'<p>Open a fresh campus sample in a new tab. Closing or refreshing it discards the practice grades and leaves saved reviews alone.</p>'+temporaryLink+'</div>'}
    ${privateTab?'':'<p><button class="tv-control" data-choices>Cookie and autosave settings</button> · <button class="tv-control" data-clear-local>Delete local data</button></p>'}
    <p>Use fictional or public examples. Keep names, account details and children’s information out of reviews. Anyone using this browser profile and scripts on this site can read saved reviews. Exported files include answers and notes.</p>
    <div class="modal-actions"><button class="button" data-action="library">Manage evaluations</button><button class="button primary" data-action="duplicate">Start a fresh review</button></div>
    <p class="local">A fresh review creates a copy with the same questions and no grades, flags or notes. The original stays in your list.</p>`,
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
  undo: undoGrade,
  diff: () => {
    if (showingReport) return
    differences = !differences
    main.querySelector('.diff-toggle').setAttribute('aria-pressed',differences)
    renderDifferences()
    if (differences && current().oldText===current().newText) notify('The responses are identical')
  },
  revisit: () => {
    const i = active.rows.findIndex(row=>row.flagged)
    if (i<0 || active.revealed) return
    searchText=''
    filter='Flagged'
    checkFlags=true
    go(i)
  },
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
    if (checkFlags && !active.rows.some(r=>r.flagged)) { checkFlags=false; filter='All' }
    updateActions()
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
      nextCopyName(),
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

function nextCopyName(){
  const root = active.name.replace(/ \(copy(?: \d+)?\)$/, '').slice(0,65)
  const names = new Set(runs.map(run=>run.name))
  let i=1
  while (names.has(root+' (copy'+(i===1?'':' '+i)+')')) i++
  return root+' (copy'+(i===1?'':' '+i)+')'
}
function setFilter(value) {
  filter = value
  checkFlags = value === 'Flagged' && complete(active) && !showingReport
  if (!showingReport) updateActions()
  refreshNav()
  if (modal.open && dialogType === 'queue') commands.queue()
}
function filterReport(value,jump=false){
  if (!showingReport || !active.revealed) return
  reportFilter=value
  main.innerHTML=report()
  el('results-filter').focus({preventScroll:true})
  if(jump) main.querySelector('.report-heading').scrollIntoView({block:'start'})
}
document.addEventListener('click', async (event) => {
  const btn = event.target.closest('button')
  if (!btn || btn.disabled) return
  const { action: name, rate, go: index, run } = btn.dataset
  if (btn.dataset.follow!=null)return jumpToCase(Number(btn.dataset.follow))
  if (btn.dataset.retest!=null)return editFollow('grade',Number(btn.dataset.retest))
  if (name==='export-retest')return exportRetest()
  if (btn.dataset.outcome) return filterReport(reportFilter===btn.dataset.outcome?'All':btn.dataset.outcome,true)
  if (rate) return score(...rate.split('-').map(Number),true)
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
  if (target.id==='fix-text')return editFollow('fix',target.value)
  if (target.id==='new-reply')return editFollow('reply',target.value)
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
  if (target.id==='case-choice')return jumpToCase(Number(target.value))
  if (target.id==='is-critical')return editFollow('critical',target.checked)
  if (target.id === 'results-filter') filterReport(target.value)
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
document.addEventListener('change',e=>{
  if(e.target.id==='character-keys') characterKeys=e.target.checked
})
document.addEventListener('keydown', (event) => {
  if (event.defaultPrevented || event.isComposing || (!characterKeys && event.key.length===1)) return
  if (!modal.open && !showingReport && undoStack.length && (event.ctrlKey || event.metaKey) &&
    !event.shiftKey && !event.altKey && event.key.toLowerCase()==='z' &&
    !event.target.matches('textarea,input,select,[contenteditable]')) {
    event.preventDefault()
    return undoGrade()
  }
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
  const name = { f: 'flag', n: 'note', d: 'diff', arrowleft: 'prev', arrowright: 'next', enter: 'advance' }[k]
  if (name) {
    event.preventDefault()
    commands[name]()
  }
})
// Refresh other tabs when a score or the active workspace changes in this browser.
window.addEventListener('storage', (event) => {
  if (privateTab || (event.key !== key && event.key !== null)) return
  if (event.newValue === null && (event.key === key || event.key === null)) {
    if (!temporary || storageIssue) {
      temporary=true
      storageIssue=''
      clearWorkspaceView()
    }
    return
  }
  if(temporary || storageIssue || !tvConsent.allowed()) return
  let updated
  try {
    if (event.storageArea !== localStorage) return
    const raw = localStorage.getItem(key)
    if (raw === null) {
      undoStack = []
      differences = checkFlags = false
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
  undoStack = []
  if (!open || open.revealed) {
    differences = checkFlags = false
    filter = reportFilter = 'All'
    searchText = ''
  }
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
function clearWorkspaceView(){
  undoStack=[]
  importVersion++
  manualRows=[]
  importRows=[]
  searchText=runName=''
  differences=checkFlags=showingReport=openNote=unsavedChanges=false
  filter=reportFilter='All'
  if (modal.open) modal.close()
  active=evaluation('Campus assistant',examples,true)
  runs=[active]
  updateStorageStatus()
  render(false)
}
// Preserve work created before opt-in. Never silently replace an earlier workspace.
tvConsent.changed=(mode,otherTab)=>{
  if(privateTab) return
  if(mode!=='allow'){
    temporary=true
    updateStorageStatus()
    if(!modal.open) refreshNav(true)
    return
  }
  if(otherTab || !temporary) return
  let previous
  try {previous=localStorage.getItem(key)}
  catch {storageIssue=unavailable; updateStorageStatus(); return}
  if(previous!==null) {
    if(!unsavedChanges || window.confirm('Open your earlier saved reviews? This will discard changes made in this tab while autosave was off. Cancel keeps this tab unsaved.')) location.reload()
    else {notify('This tab stays unsaved. Your previous reviews remain stored.'); return false}
    return
  }
  temporary=false
  storageIssue=''
  // Persist the shuffled sample order at opt-in so all tabs share its identity.
  save()
  updateStorageStatus()
  if(!modal.open) refreshNav(true)
}
if(!temporary && !storageIssue && newWorkspace) save()
else updateStorageStatus()
render(false)
if (privateTab && !practice && params.get('temporary')!=='release') newRun()
