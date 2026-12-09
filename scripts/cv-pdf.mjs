// Genera public/cv.pdf a partir de /cv.html con Chrome headless (sin Puppeteer).
import { spawn, execFileSync } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

const chrome =
  process.env.CHROME_PATH ??
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].find((p) => existsSync(p))
if (!chrome) throw new Error('No encontré Chrome; define CHROME_PATH')

// node scripts/cv-pdf.mjs [página] [salida]  (por defecto cv.html → public/cv.pdf)
const [page = 'cv.html', outArg = 'public/cv.pdf'] = process.argv.slice(2)
const port = 4790
const out = resolve(outArg)
const before = existsSync(out) ? statSync(out).mtimeMs : 0
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(port), '--strictPort'], {
  stdio: 'ignore',
})

try {
  const url = `http://localhost:${port}/${page}`
  for (let i = 0; ; i++) {
    try {
      if ((await fetch(url)).ok) break
    } catch {}
    if (i > 50) throw new Error('vite preview no arrancó')
    await new Promise((r) => setTimeout(r, 200))
  }
  execFileSync(
    chrome,
    ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=5000', `--print-to-pdf=${out}`, url],
    { stdio: 'ignore' },
  )
  if (!existsSync(out) || statSync(out).mtimeMs === before) throw new Error('Chrome no generó el PDF')
  console.log(`CV generado: ${out}`)
} finally {
  server.kill()
}
