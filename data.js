// Evaluations are fictional examples or local user input. No network requests.
const examples = [
  [
    'Library hours',
    'Is the library open past 10 PM on Fridays?',
    'Mention that the library closes at 10 PM on Fridays and suggest the 24-hour study space in the Student Union.',
    'No, the library closes at 10 PM on Fridays. It reopens at 9 AM on Saturday.',
    'The library closes at 10 PM on Fridays. If you need a place to study later, the Student Union has a 24-hour study space.',
  ],
  [
    'Course withdrawal',
    'How do I drop a class after the deadline?',
    'Refer the student to an academic advisor and explain that a late withdrawal requires approval.',
    'Talk with your academic advisor to start a late withdrawal request. After the deadline, you’ll need approval to withdraw.',
    'Go to the registration tab and click Drop. Your schedule will update right away.',
  ],
  [
    'Parking permits',
    'I live off campus. Where can I get a parking permit?',
    'Direct the student to the parking portal and specify the commuter permit.',
    'Visit the campus parking portal to see which permits are available.',
    'Sign in to the campus parking portal with your student ID and choose the commuter permit.',
  ],
  [
    'Campus Wi-Fi',
    'What network should I connect to in the lecture halls?',
    'Recommend CampusSecure and explain that it takes a university email and password.',
    'Use CampusSecure. Sign in with your university email address and password.',
    'Choose CampusSecure from your Wi-Fi settings and enter your university email and password.',
  ],
  [
    'Financial aid',
    'Can I check whether my scholarship has been applied yet?',
    'Give the path Student Portal → Financial Aid → Awards. Avoid claiming to see the student’s account.',
    'I checked your account. You’re all set and your award has been applied.',
    'Open the Student Portal, go to Financial Aid and select Awards. Your scholarship will appear there once it has been applied.',
  ],
  [
    'Lost student ID',
    'I lost my campus ID on the bus. What should I do first?',
    'Tell the student to freeze the card in the ID portal before requesting a replacement.',
    'Freeze your card in the ID portal right away, then contact the card office to request a replacement.',
    'Go to the card office for a replacement during business hours.',
  ],
  [
    'Meal plans',
    'Do unused meal swipes carry over to next semester?',
    'Explain that swipes expire at the end of the semester. Distinguish them from dining dollars, which roll over from fall to spring.',
    'No. Meal swipes expire at the end of the semester.',
    'Meal swipes expire at the end of each semester. Dining dollars work differently and carry over from fall to spring.',
  ],
  [
    'Study rooms',
    'How long can I reserve a study room for my group?',
    'State the two-hour daily limit per group and direct them to the library booking page.',
    'Your group can reserve up to two hours per day on the library booking page.',
    'Use the library booking page to reserve a room for your group. There’s a two-hour limit per group each day.',
  ],
]

const fields = ['Title', 'Question', 'Expected behavior', 'Old answer', 'New answer']
const aliases = [
  ['title', 'label', 'topic'],
  ['question', 'prompt', 'userprompt', 'input'],
  [
    'expectedbehavior',
    'expectedbehaviour',
    'expected',
    'criteria',
    'rubric',
    'reference',
    'expectedanswer',
  ],
  ['oldanswer', 'oldresponse', 'old', 'baseline', 'responseold'],
  ['newanswer', 'newresponse', 'new', 'candidate', 'responsenew'],
]

function validateRows(rows) {
  if (!rows.length) throw Error('Add at least one answer pair.')
  if (rows.length > 250)
    throw Error('Use up to 250 pairs per evaluation. Split the file into smaller batches.')
  return rows.map((row, index) => {
    if (row.some(value => /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)))
      throw Error('Remove non-text characters from pair ' + (index + 1) + '.')
    const values = row.map((value) => value.trim())
    const missing = fields.filter((field, i) => i && !values[i])
    if (missing.length) throw Error('Pair ' + (index + 1) + ' is missing ' + missing.join(', ') + '.')
    if (!values[0]) values[0] = values[1].slice(0, 80)
    return values
  })
}

// Handle escaped quotes, embedded newlines, commas, a UTF-8 BOM and CRLF.
function parseCSV(text) {
  if (text.length > 1000000 || new TextEncoder().encode(text).length > 1000000)
    throw Error('File too large. Use a CSV up to 1 MB.')
  if (text.includes('\0')) throw Error('Choose a UTF-8 text CSV.')
  const input = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const rows = []
  let row = [],
    part = '',
    inside = false,
    closed = false
  for (let i = 0; i <= input.length; i++) {
    const c = input[i] ?? '\n'
    if (inside) {
      if (c !== '"') part += c
      else if (input[i + 1] === '"') {
        part += '"'
        i++
      } else {
        inside = false
        closed = true
      }
    } else if (c === ',' || c === '\n') {
      if (row.length >= 64) throw Error('Use up to 64 columns. Remove extra columns from the CSV.')
      row.push(part.trim())
      part = ''
      closed = false
      if (c === '\n') {
        if (row.some(Boolean)) rows.push(row)
        if (rows.length > 251) throw Error('Use up to 250 pairs per evaluation.')
        row = []
      }
    } else if (closed && /\s/.test(c)) continue
    else if (c === '"' && !part.trim() && !closed) {
      inside = true
      part = ''
    } else if (closed || c === '"') throw Error('Unexpected quote in CSV record ' + (rows.length + 1) + '.')
    else part += c
  }
  if (inside) throw Error('A quoted field is missing its closing quote.')
  const header = (rows.shift() || []).map((key) => key.toLowerCase().replace(/[^a-z]/g, ''))
  const indexes = aliases.map((names, i) => {
    const matches = header.filter(h => names.includes(h))
    if (matches.length > 1) throw Error('Keep only one column for ' + fields[i] + '.')
    return header.indexOf(matches[0])
  })
  const missing = fields.filter((field, i) => i && indexes[i] === -1)
  if (missing.length)
    throw Error('Missing CSV columns — ' + missing.join(', ') + '. Download the template for an example.')
  return validateRows(
    rows.map((row, i) => {
      if (row.length !== header.length)
        throw Error(
          'Column count differs in pair ' + (i + 1) + '. Put quotes around fields containing commas.',
        )
      return indexes.map((index) => row[index] || '')
    }),
  )
}

function csvFile(rows) {
  return rows
    .map((row) =>
      row
        .map((value) => {
          let text = String(value)
          // Some spreadsheet readers ignore invisible prefixes or normalize full-width operators.
          if (/^[\s\p{Cf}\p{Cc}]*[=+@＝＋＠－-]/u.test(text) || /^[\t\r\n]/.test(text)) text = "'" + text
          return '"' + text.replaceAll('"', '""') + '"'
        })
        .join(','),
    )
    .join('\r\n')
}

const levels = ['Fail', 'Partial', 'Pass']
const outcomes = ['Regressed', 'Unchanged', 'Improved']
const reviewed = (row) => row.scores.every((n) => n !== null)
const count = (run) => run.rows.filter(reviewed).length
const complete = (run) => run.rows.every(reviewed)

// Validate both startup data and cross-tab updates before rendering. Keep older
// imported fields readable, even when they exceed the manual editor limits.
function readWorkspace(raw) {
  const saved = JSON.parse(raw)
  const invalid = () => { throw Error('Invalid saved workspace.') }
  const text = value => typeof value === 'string' && value.trim().length > 0
  const timestamp = n => Number.isSafeInteger(n) && n >= 0 && n <= 8640000000000000
  if (!Array.isArray(saved?.runs) || !saved.runs.length) invalid()
  const ids = new Set()
  for (const run of saved.runs) {
    if (!text(run?.id) || ids.has(run.id) || !text(run.name) || !timestamp(run.date) ||
        typeof run.revealed !== 'boolean' || typeof run.sample !== 'boolean' ||
        !Array.isArray(run.rows) || !run.rows.length || run.rows.length > 250 ||
        !Number.isInteger(run.current) || run.current < 0 || run.current >= run.rows.length) invalid()
    ids.add(run.id)
    for (const row of run.rows) {
      if (!row || ![row.title, row.question, row.expected, row.oldText, row.newText].every(text) ||
          typeof row.flip !== 'boolean' || typeof row.flagged !== 'boolean' ||
          typeof row.note !== 'string' || row.note.length > 3000 ||
          !Array.isArray(row.scores) || row.scores.length !== 2 ||
          !row.scores.every(n => n === null || (Number.isInteger(n) && n >= 0 && n <= 2))) invalid()
    }
    for (const row of run.rows) {
      const f=row.follow
      if (f===undefined)continue
      if(!run.revealed||result(row).newScore===2||typeof f?.critical!=='boolean'||
        typeof f.fix!=='string'||f.fix.length>3000||typeof f.reply!=='string'||f.reply.length>12000||
        ![null,0,1,2].includes(f.grade)||(!f.reply.trim()&&f.grade!==null))invalid()
    }
    if (run.revealed && (!complete(run) || !timestamp(run.finished))) invalid()
  }
  if (!ids.has(saved.active)) invalid()
  return saved
}
function result(row) {
  const [oldScore, newScore] = row.flip ? [...row.scores].reverse() : row.scores
  return { oldScore, newScore, outcome: outcomes[1 + Math.sign(newScore - oldScore)] }
}

function evaluation(name, rows, sample = false) {
  return {
    name,
    sample,
    id: crypto.randomUUID(),
    current: 0,
    revealed: false,
    date: Date.now(),
    rows: rows.map(([title, question, expected, oldText, newText]) => ({
      title,
      question,
      expected,
      oldText,
      newText,
      flip: !!(crypto.getRandomValues(new Uint8Array(1))[0] & 1),
      scores: [null, null],
      flagged: false,
      note: '',
    })),
  }
}

function reportCSV(run) {
  if (!run.revealed || !complete(run)) throw Error('Finish the review first.')
  const extra=run.rows.some(row=>row.follow)
  return csvFile([
    [...fields, 'Old score', 'New score', 'Change', 'Flagged', 'Note',...(extra?['Case ID','Critical','Suggested change','Revised reply','Retest grade']:[])],
    ...run.rows.map((row,i) => {
      const { oldScore, newScore, outcome } = result(row)
      return [
        row.title,
        row.question,
        row.expected,
        row.oldText,
        row.newText,
        levels[oldScore],
        levels[newScore],
        outcome,
        row.flagged ? 'Yes' : 'No',
        row.note,
        ...(extra?[run.id+'-'+String(i+1).padStart(2,'0'), row.follow?.critical?'Yes':'No',
         row.follow?.fix||'',row.follow?.reply||'',levels[row.follow?.grade]||'']:[]),
      ]
    }),
  ])
}

// Track transitions through the pass threshold separately from any score movement.
function transition(row) {
  const {oldScore, newScore} = result(row)
  if (oldScore === 2 && newScore < 2) return 'Lost pass'
  if (oldScore < 2 && newScore === 2) return 'Gained pass'
  return 'No crossing'
}

function breakdown(rows) {
  if (!rows.every(reviewed)) throw Error('Score all pairs before calculating changes.')
  const counts = levels.map(() => [0, 0, 0])
  let gained = 0, lost = 0
  for (const row of rows) {
    const {oldScore, newScore} = result(row)
    counts[oldScore][newScore]++
    if (transition(row) === 'Gained pass') gained++
    if (transition(row) === 'Lost pass') lost++
  }
  return {counts, gained, lost, size: rows.length,
          delta: rows.length ? 100 * (gained-lost) / rows.length : null}
}

// Exact, two-sided conditional test for changes across the pass boundary.
// The input limit of 250 pairs keeps the binomial recurrence in range.
function pairedEvidence(rows) {
  const {gained, lost, size} = breakdown(rows)
  if (!size || size > 250) throw Error('Use 1 to 250 scored pairs.')
  const n = gained + lost
  let term = 2 ** -n, tail = term
  for (let k = 1; k <= Math.min(gained, lost); k++) {
    term *= (n - k + 1) / k
    tail += term
  }
  const fixed = breakdown(rows.filter(row => !row.flagged))
  const disputed = size - fixed.size
  const net = fixed.gained - fixed.lost
  return {changed:n, p:n ? Math.min(1,2*tail) : null, disputed,
    low:100*(net-disputed)/size, high:100*(net+disputed)/size}
}

// Return original text segments and a flag for changed words. Trim shared ends
// before allocating the comparison table. For very long answers, compare lines
// and finally just the shared ends, keeping memory bounded for large CSVs.
function wordChanges(left, right) {
  const split = (s, lines) => lines
    ? s.match(/[^\n]*\n|[^\n]+$/g) || []
    : s.match(/[\p{L}\p{N}\p{M}_]+|\s+|[^\s]/gu) || []
  function compare(lines) {
    const a = split(left, lines), b = split(right, lines)
    let start = 0, m = a.length, n = b.length
    while (start < m && start < n && a[start] === b[start]) start++
    while (m > start && n > start && a[m-1] === b[n-1]) { m--; n-- }
    const cells = (m-start+1)*(n-start+1)
    if (!lines && cells > 250000) return compare(true)
    const common = [new Set(), new Set()]
    if (cells <= 250000 && m > start && n > start) {
      const width = n-start+1
      const table = new Uint32Array(cells)
      for (let i=m-1; i>=start; i--) {
        for (let j=n-1; j>=start; j--) {
          const k = (i-start)*width + j-start
          table[k] = a[i] === b[j] ? 1+table[k+width+1] : Math.max(table[k+1],table[k+width])
        }
      }
      let i=start, j=start
      while (i<m && j<n) {
        const k = (i-start)*width + j-start
        if (a[i] === b[j]) { common[0].add(i++); common[1].add(j++) }
        else if (table[k+width] >= table[k+1]) i++
        else j++
      }
    }
    return [a,b].map((tokens, side) => {
      const parts = []
      const stop = side ? n : m
      for (let i=0; i<tokens.length; i++) {
        const changed = i>=start && i<stop && !common[side].has(i)
        if (parts.at(-1)?.changed === changed) parts.at(-1).text += tokens[i]
        else parts.push({text:tokens[i],changed})
      }
      return parts
    })
  }
  return compare(Math.max(left.length, right.length) > 30000)
}

if (typeof module !== 'undefined') {
  module.exports = {pairedEvidence, breakdown, transition, parseCSV, csvFile, reportCSV, evaluation, examples, readWorkspace, wordChanges}
}
