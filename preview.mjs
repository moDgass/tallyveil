// Serve exactly the app assets, without injecting a development client into the page.
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
const files = new Map([
  ['/', 'text/html'], ['/index.html', 'text/html'], ['/app.js', 'text/javascript'],
  ['/controls.css', 'text/css'], ['/controls.js','text/javascript'],
  ['/data.js', 'text/javascript'], ['/style.css', 'text/css'], ['/tallyveil.svg', 'image/svg+xml'],
  ['/fonts/inter.woff2', 'font/woff2'],
])
const port = Number(process.argv[2] || 5180)
createServer((req,res) => {
  const path = req.url.split('?')[0]
  if (!files.has(path) || !['GET','HEAD'].includes(req.method)) return res.writeHead(404).end()
  const file = new URL(path === '/' ? 'index.html' : '.' + path,import.meta.url)
  res.writeHead(200, {'Content-Type':files.get(path), 'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
  res.end(readFileSync(file))
}).listen(port, '127.0.0.1', () => console.log('TallyVeil at http://127.0.0.1:' + port + '/'))
