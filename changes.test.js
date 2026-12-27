const { test } = require('node:test')
const assert = require('node:assert/strict')
const { wordChanges } = require('./data.js')

test('text highlighting preserves punctuation, line breaks, identical text and long answers',()=>{
  for (const [a,b] of [
    ['A  B?','A  B!'],['First\nsecond','first\nsecond'],['','Extra'],['Same','Same'],
    ['<b>raw</b>','<b>changed</b>'],['word '.repeat(8000),'text '.repeat(7000)],
    ['change '.repeat(2000),'words '.repeat(1200)], ['mañana ☀️','mañana ⛈️']
  ]) {
    const result=wordChanges(a,b)
    assert.deepEqual(result.map(parts=>parts.map(p=>p.text).join('')),[a,b])
    assert.equal(result.flat().some(p=>p.changed),a!==b)
  }
  assert.deepEqual(wordChanges('Pay $15 today','Pay $25 today').map(parts=>parts.filter(p=>p.changed).map(p=>p.text)),[['15'],['25']])
})
