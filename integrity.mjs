// Run after changing a script or stylesheet. CI checks these fingerprints too.
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
const path = name => new URL(name, import.meta.url)
const original = readFileSync(path('index.html'), 'utf8')
let page = original
for (const name of ['app.js','data.js','style.css','controls.js','controls.css']) {
  const digest = createHash('sha384').update(readFileSync(path(name))).digest('base64')
  const match = new RegExp('"' + '\\./' + name.replace('.', '\\.') + '(?:\\?v=[a-f0-9]+)?"(?: integrity="[^"]*")?', 'g')
  if (page.match(match)?.length !== 1) throw Error('Missing or duplicate reference to ' + name)
  const version = Buffer.from(digest, 'base64').toString('hex').slice(0,16)
  page = page.replace(match, '"./' + name + '?v=' + version + '" integrity="sha384-' + digest + '"')
}
if (process.argv.includes('--check')) {
  if (page !== original) throw Error('Run node integrity.mjs to update index.html.')
} else if (page !== original) writeFileSync(path('index.html'), page)
