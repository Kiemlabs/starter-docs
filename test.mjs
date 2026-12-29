import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const output = file => readFileSync('dist/client/' + file, 'utf8')
const page = (path = '') => output(path + 'index.html')
const sitemap = output('sitemap.xml')

import { matches } from './public/search.mjs'
assert.ok(matches('first grid of cards', '  CARDS   grid '))
assert.ok(!matches('plain text', 'missing'))
for (const slug of ['', 'stack', 'cluster', 'tiles', 'spacing']) {
  const path = slug ? 'guide/' + slug + '/' : ''
  const html = page(path)
  assert.equal(html.match(/aria-current="page"/g)?.length, 1)
  assert.ok(html.includes('href="/' + path + '" aria-current="page"'))
  assert.match(html, /class="tok-/)
  assert.match(html, /data-terms=/)
  assert.ok(sitemap.includes('/' + path + '</loc>'))
}
for (const name of ['stack', 'cluster', 'tiles']) assert.ok(output('trellis.css').includes('.' + name))
