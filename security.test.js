const test = require('node:test')
const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const {readFileSync} = require('node:fs')
const {join} = require('node:path')
const {examples,evaluation,readWorkspace,parseCSV,csvFile} = require('./data')
const header = 'Question,Expected,Old,New\n'

test('current and previous valid workspaces load, inconsistent scores and positions do not',()=>{
  const run = evaluation('First review', examples, true)
  const saved = {active:run.id, runs:[run]}
  const load = () => readWorkspace(JSON.stringify(saved))
  assert.deepEqual(load(),saved)
  for (const change of [{current:-1},{current:run.rows.length},{revealed:true},{rows:[]},{date:null}]) {
    const altered = {active:run.id, runs:[{...run,...change}]}
    assert.throws(()=>readWorkspace(JSON.stringify(altered)))
  }
  for (const scores of [[],[1],[1,3],['1',null],[1,2,0]]) {
    run.rows[0].scores=scores
    assert.throws(load)
  }
  run.rows.forEach(r=>r.scores=[0,2])
  run.revealed=true
  run.finished=Date.now()
  assert.deepEqual(load(),saved)
  saved.runs.push(run)
  assert.throws(load)
})

test('limit imports, handle unambiguous columns and reject invalid text',()=>{
  assert.equal(parseCSV(header+'q,e,a,b\n'.repeat(250)).length,250)
  assert.throws(()=>parseCSV(header+'q,e,a,b\n'.repeat(251)),/250/)
  assert.throws(()=>parseCSV(header+'q,e,a,b'+'é'.repeat(500000)),/too large/)
  assert.throws(()=>parseCSV(header+','.repeat(65)),/64 columns/)
  assert.throws(()=>parseCSV('Question,Prompt,Expected,Old,New\nq,q,e,a,b'),/only one/)
  assert.throws(()=>parseCSV(header+'q,e,\0,b'),/UTF-8/)
  assert.equal(parseCSV(header+'q,e,one,two')[0][4],'two')
})

test('CSV quotes every field and protects leading operators and control characters',()=>{
  for (const value of ['+1','-2','@test','＝1','＋2','－3','＠a','\tTitle','\ntext','\u200b=1','  =1']) {
    assert.equal(csvFile([[value]]),'"'+"'"+value+'"')
  }
  assert.equal(csvFile([['a,"b"','two\nlines']]),'"a,""b""","two\nlines"')
})

test('production asset integrity matches the published files and policy',()=>{
  execFileSync(process.execPath,['integrity.mjs','--check'],{cwd:__dirname})
  const html = readFileSync(join(__dirname,'index.html'),'utf8')
  assert.match(html,/Content-Security-Policy/)
  assert.ok(html.indexOf('Content-Security-Policy') < html.indexOf('<script'))
  assert.ok(!html.includes('unsafe-'))
  for (const directive of ['connect-src','frame-src','form-action','base-uri','object-src']) {
    assert.ok(html.includes(directive+" 'none'"))
  }
  assert.equal(html.match(/integrity="sha384-/g).length,3)
})
