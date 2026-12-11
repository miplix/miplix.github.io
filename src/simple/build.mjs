// Простые варианты: node src/simple/build.mjs → ../mml-menu/, ../mml-card/, ../mml-works/
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import site from '../make-me-lashes/content.mjs'
import author from '../author.mjs'
import { kit } from './parts.mjs'
import { stamp } from '../kit/stamp.mjs'

const here = dirname(fileURLToPath(import.meta.url)), src = join(here, '..'), img = join(src, site.slug, 'img')
for (const name of ['menu', 'card', 'works']) {
  const { body, color, first } = await import(`./${name}.mjs`)
  const slug = 'mml-' + name, out = join(src, '..', slug), k = kit(site, author)
  const html = k.html(slug, color, body(k), first)
  rmSync(out, { recursive: true, force: true }); for (const d of ['img', 'js']) mkdirSync(join(out, d), { recursive: true })
  cpSync(join(src, 'kit/fonts'), join(out, 'fonts'), { recursive: true })
  for (const f of new Set([...html.matchAll(/img\/([\w-]+\.(?:webp|png))/g)].map((m) => m[1]))) cpSync(join(img, f), join(out, 'img', f))
  const og = join(here, `og-${name}.jpg`); cpSync(existsSync(og) ? og : join(img, 'og.jpg'), join(out, 'img/og.jpg'))
  for (const f of ['i18n.js', 'ui.js']) cpSync(join(src, 'kit/js', f), join(out, 'js', f))
  cpSync(join(here, 'main.js'), join(out, 'js/main.js'))
  writeFileSync(join(out, 'style.css'), [join(src, 'kit/fonts.css'), join(here, 'base.css'), join(here, name + '.css')].map((f) => readFileSync(f, 'utf8')).join('\n'))
  writeFileSync(join(out, 'index.html'), html)
  stamp(join(out, 'index.html'), join(out, 'js'), join(out, 'style.css'))
  console.log('готово:', slug)
}
