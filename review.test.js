const test = require('node:test')
const assert = require('node:assert/strict')
const {breakdown,transition,parseCSV,csvFile,reportCSV,evaluation,examples} = require('./data')
const pair = (a,b,flip=false) => ({scores: flip ? [b,a] : [a,b], flip})

test('blind answer order preserves the direction and table',()=>{
  for(const flip of [true,false]){
    const rows=[pair(2,0,flip),pair(0,1,flip),pair(1,2,flip),pair(2,2,flip)]
    assert.deepEqual(breakdown(rows),{counts:[[0,1,0],[0,0,1],[1,0,1]],gained:1,lost:1,delta:0,size:4})
    assert.equal(transition(rows[0]),'Lost pass')
    assert.equal(transition(rows[1]),'No crossing')
  }
})
test('empty and incomplete reviews',()=>{
  assert.equal(breakdown([]).delta,null)
  assert.throws(()=>breakdown([pair(2,null)]))
  const run=evaluation('Check',examples)
  assert.throws(()=>reportCSV(run))
  run.rows.forEach(r=>r.scores=[1,2])
  assert.throws(()=>reportCSV(run))
  run.revealed=true
  assert.equal(parseCSV(reportCSV(run)).length,examples.length)
})
test('quoted fields and formula prefixes',()=>{
  const rows=[['Question','Expected behavior','Old answer','New answer'],['a,b','line\nbreak','"word"','=1+1']]
  assert.deepEqual(parseCSV(csvFile(rows))[0].slice(1),['a,b','line\nbreak','"word"',"'=1+1"])
  assert.throws(()=>parseCSV('bad header\n1,2'))
  assert.throws(()=>parseCSV('Question,"Expected'))
})

const {pairedEvidence} = require('./data')
test('paired evidence uses only the discordant passes and treats either direction alike',()=>{
  const gains=Array.from({length:6},(_,i)=>pair(1,2,i%2===0))
  const same=pair(0,1)
  assert.equal(pairedEvidence([...gains,same]).p,.03125)
  assert.equal(pairedEvidence(gains.map(()=>pair(2,1))).p,.03125)
  assert.equal(pairedEvidence([...gains,pair(2,0)]).p,.125)
  assert.equal(pairedEvidence([same]).p,null)
  assert.equal(pairedEvidence([pair(2,0),pair(0,2)]).p,1)
  assert.ok(pairedEvidence(Array(250).fill(pair(2,0))).p>0)
  assert.throws(()=>pairedEvidence([]))
  assert.throws(()=>pairedEvidence([pair(null,2)]))
})
test('flagged grades change the extreme range without editing the original scores',()=>{
  const rows=[pair(0,2),pair(0,0),{...pair(0,1),flagged:true},pair(2,2)]
  const before=JSON.stringify(rows)
  const result=pairedEvidence(rows)
  assert.deepEqual([result.low,result.high,result.disputed],[0,50,1])
  assert.equal(JSON.stringify(rows),before)
  const uncertain=pairedEvidence(rows.map(r=>({...r,flagged:true})))
  assert.deepEqual([uncertain.low,uncertain.high],[-100,100])
})
