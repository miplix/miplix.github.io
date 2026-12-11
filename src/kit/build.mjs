// Сборка: node kit/build.mjs make-me-lashes → ../make-me-lashes/ (готовая папка, можно отдать клиенту целиком)
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { page } from './page.mjs'
import { stamp } from './stamp.mjs'

const kit = dirname(fileURLToPath(import.meta.url)), src = join(kit, '..')
const slug = process.argv[2]
const site = (await import(join(src, slug, 'content.mjs'))).default
const author = (await import(join(src, 'author.mjs'))).default
const out = join(src, '..', slug)

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
cpSync(join(src, slug, 'img'), join(out, 'img'), { recursive: true })
cpSync(join(kit, 'fonts'), join(out, 'fonts'), { recursive: true })
cpSync(join(kit, 'js'), join(out, 'js'), { recursive: true })
const css = ['fonts.css', ...readdirSync(join(kit, 'css')).sort().map((f) => 'css/' + f)]
writeFileSync(join(out, 'style.css'), css.map((f) => readFileSync(join(kit, f), 'utf8')).join('\n'))
writeFileSync(join(out, 'index.html'), page(site, author))
stamp(join(out, 'index.html'), join(out, 'js'), join(out, 'style.css'))
console.log('готово:', out)
