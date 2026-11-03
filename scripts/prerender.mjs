// Injects the server-rendered app into dist/index.html, then removes the temporary SSR bundle.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssrDir = path.resolve('dist-ssr')
const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const file = path.join(dist, 'index.html')
const html = fs.readFileSync(file, 'utf8')
if (!html.includes('<!--app-->')) throw new Error('prerender: <!--app--> placeholder not found in dist/index.html')

const app = render()
fs.writeFileSync(file, html.replace('<!--app-->', app))
fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: injected ${(app.length / 1024).toFixed(1)} kB of HTML into dist/index.html`)
