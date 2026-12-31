import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const source = readFileSync(process.argv[2], 'utf8')
assert.ok(source.includes('<title>UniChoose') && source.includes('["H4sI'))
const icon = source.match(/<link rel="icon" href="(data:image\/svg\+xml;base64,[^"]+)"/)?.[1]
assert.ok(icon)
const page = source
  .replace(/<meta name="(?:google-site-verification|yandex-verification)"[^>]*>/g, '')
  .replace('<head>', '<head>\n  <meta name="robots" content="noindex,follow">')
  .replaceAll('.src="/mark.svg"', '.src=' + JSON.stringify(icon))
assert.ok(page.includes('noindex,follow'))
assert.ok(!page.includes('http://') && !page.includes('google-site-verification'))
mkdirSync('public', {recursive:true})
writeFileSync('public/index.html', page)
