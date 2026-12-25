// Сборка: node src/hakuna-matata-batumi/build.mjs — скрипты одним файлом, стили и первые породы внутри страницы
import { createRequire } from 'node:module'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, '../../hakuna-matata-batumi')
const esbuild = createRequire(join(HERE, '../../../../../golden-drop/package.json'))('esbuild')
const read = (f) => readFileSync(join(HERE, f), 'utf8')
const files = (d) => readdirSync(join(OUT, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(`${d}/${e.name}`) : [`${d}/${e.name}`])).filter((f) => !f.includes('.DS_')).sort()
const hash = (parts) => { const h = createHash('sha256'); parts.forEach((p) => h.update(p)); return h.digest('hex').slice(0, 8) }

const V = hash([...files('img'), ...files('fonts')].map((f) => readFileSync(join(OUT, f)))) // картинки и шрифты
const common = { bundle: true, minify: true, write: false, charset: 'utf8', define: { V: JSON.stringify(V) } }
const js = esbuild.buildSync({ ...common, entryPoints: [join(HERE, 'js/main.js')], format: 'iife', target: ['safari14', 'chrome90'] }).outputFiles[0].text
// Старым браузерам (Chrome до 111, Safari до 16.2) — та же строка без dvh/svh и color-mix, новая идёт следом и побеждает
const TONE = { '#fff': '255,255,255', 'var(--ink)': '18,26,42', currentColor: '140,150,172' }
const older = (v) => v.replace(/([\d.])[ds]vh/g, '$1vh').replace(/color-mix\(in srgb,(#fff|var\(--ink\)|currentColor) (\d+)%,transparent\)/g, (_, c, n) => `rgba(${TONE[c]},${n / 100})`)
const fallback = (s) => s.replace(/([{;]\s*)([\w-]+):([^;{}]*(?:\d[ds]vh|color-mix)[^;{}]*)/g, (_, a, p, v) => `${a}${p}:${older(v)};${p}:${v}`)
const css = esbuild.transformSync(fallback(['style', 'catalog', 'pick', 'salons'].map((n) => read(`css/${n}.css`)).join('\n')), { loader: 'css', minify: true, charset: 'utf8' }).code.trim().replace(/fonts\/[\w-]+\.woff2/g, `$&?v=${V}`)
const { ROWS } = await import('data:text/javascript;base64,' + Buffer.from(esbuild.buildSync({ ...common, format: 'esm', stdin: { resolveDir: join(HERE, 'js'), contents: "import { DOGS } from './breeds.js'; import { rows, SHORT } from './rows.js'; export const ROWS = rows(DOGS.slice(0, SHORT))" } }).outputFiles[0].text).toString('base64'))

const FIRST = ['notoserifdisplay-n-cyrillic', 'notoserifdisplay-n-latin', 'notoserifdisplay-i-latin', 'golostext-n-cyrillic'].map((f) => `fonts/${f}.woff2?v=${V}`)
const A = hash([js])
const html = read('index.html').replace(/(src|srcset|href)="(img\/[^"?]+)"/g, `$1="$2?v=${V}"`).replace('src="app.js"', `src="app.js?v=${A}"`)
  .replace('{{fonts}}', () => FIRST.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${f}" crossorigin>`).join('')).replace('{{css}}', () => css).replace('{{rows}}', () => ROWS)
const keep = [`app.js?v=${A}`, ...FIRST, ...html.match(/img\/pets\/s\/[^"]+/g)]
writeFileSync(join(OUT, 'app.js'), js); writeFileSync(join(OUT, 'index.html'), html)
writeFileSync(join(OUT, 'sw.js'), read('sw.js').replace('__NAME__', `akuna-${hash([html, js])}`).replace('__KEEP__', JSON.stringify(keep)))
writeFileSync(join(OUT, 'credits.css'), esbuild.transformSync(read('css/style.css'), { loader: 'css', minify: true, charset: 'utf8' }).code)
console.log('страница', Math.round(html.length / 1024), 'КБ, скрипты', Math.round(js.length / 1024), 'КБ, картинки', V, 'скрипты', A)
