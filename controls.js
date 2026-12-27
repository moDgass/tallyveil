// Shared storage controls for the public site and standalone app. No network calls.
const tvConsent = (() => {
  const choiceKey = 'tallyveil.choice.v1'
  const workspace = 'tandem.workspace.v1'
  const lifetime = 180 * 24 * 60 * 60 * 1000
  const app = !!document.getElementById('queue')
  const privateTab = app && new URLSearchParams(location.search).has('temporary')
  const framed = window.top !== window.self
  const legal = app ? 'https://tallyveil.pages.dev' : ''
  function read() {
    if (privateTab || framed) return ''
    try {
      const value = JSON.parse(localStorage.getItem(choiceKey))
      if (value && ['allow','off'].includes(value.mode) && Number.isFinite(value.until) && value.until > Date.now()) return value.mode
      if (value) localStorage.removeItem(choiceKey)
    } catch {}
    return ''
  }
  const api = { allowed: () => read() === 'allow', before: null, changed: null }
  if (privateTab || framed) return api
  const section = document.createElement('section')
  section.className = 'tv-notice'
  section.setAttribute('aria-label', 'Cookie and storage choices')
  section.innerHTML = `<div class="tv-choice-copy"><strong>Cookies &amp; storage</strong>
    <span id="tv-detail"></span> No ads or tracking cookies.
    <a href="${legal}/cookies" target="_blank" rel="noopener noreferrer">Cookie policy</a></div>
    <div class="tv-choices"><button type="button" data-mode="off">Use without saving</button>
    <button type="button" data-mode="allow">Allow autosave</button></div>`
  const output = document.createElement('div')
  output.className = 'tv-feedback'
  output.setAttribute('role','status')
  const skip = document.querySelector('.skip')
  if(skip) skip.after(section)
  else document.body.prepend(section)
  section.after(output)
  let opener
  let feedbackTimer
  function tell(message) {
    clearTimeout(feedbackTimer)
    output.textContent = message
    feedbackTimer = setTimeout(() => { output.textContent = '' }, 8000)
  }
  function show(open, focus=false) {
    const mode = read()
    const detail = mode==='allow' ? 'Autosave is on.' : 'Autosave is off.'
    section.querySelector('#tv-detail').textContent = detail+' Save reviews in this browser for this site? We remember either choice for 180 days.'
    section.hidden = !open
    if (focus) section.querySelector('button').focus()
  }
  show(!read())
  function choose(mode) {
    if (api.before && api.before(mode) === false) return
    try {
      localStorage.setItem(choiceKey, JSON.stringify({mode,until:Date.now()+lifetime}))
    } catch {
      tell('Your browser blocked this change. Check site storage in your browser settings. To avoid saving, use a temporary review.')
      return
    }
    section.hidden = true
    if (api.changed && api.changed(mode)===false) return
    tell(mode==='allow' ? 'Autosave allowed on this site. Reopen the app in any other tabs to use it.' : 'Autosave off. Previously saved reviews remain until you delete them.')
    if (opener?.isConnected) opener.focus()
    else document.querySelector('main')?.focus({preventScroll:true})
  }
  document.addEventListener('click',event=>{
    const btn=event.target.closest('[data-choices],[data-mode],[data-clear-local]')
    if(!btn) return
    if(btn.hasAttribute('data-choices')){
      opener=btn
      if(btn.closest('dialog')) {
        opener=document.querySelector('.tv-links [data-choices]')
        btn.closest('dialog').close()
      }
      show(true,true)
      section.scrollIntoView({block:'start'})
    } else if (btn.hasAttribute('data-clear-local')) {
      if (!window.confirm('Delete all TallyVeil reviews, imported answers, notes and grades on this site in this browser? This resets open saved reviews, turns off autosave and forgets your choice. This cannot be undone. Email, downloads and other sites are unaffected.')) return
      try {
        localStorage.removeItem(workspace)
        localStorage.removeItem(choiceKey)
      } catch {
        tell('Deletion could not be verified. Clear site data in your browser settings.')
        return
      }
      if(app) location.reload()
      else {
        show(true)
        tell('TallyVeil’s stored reviews and preference were removed from this site in this browser.')
      }
    } else choose(btn.dataset.mode)
  })
  window.addEventListener('storage',e=>{
    if(e.key!==choiceKey && e.key!==null) return
    show(!read())
    if(api.changed) api.changed(read(),true)
  })
  return api
})()
