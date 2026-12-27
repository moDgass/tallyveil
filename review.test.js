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
