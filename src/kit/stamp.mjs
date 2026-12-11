// Версия в адресах стилей и скриптов: после выкладки браузер не смешает старые файлы с новыми.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export function stamp(html, jsDir, css) {
  const js = readdirSync(jsDir).filter((f) => f.endsWith('.js')).map((f) => join(jsDir, f))
  const sum = createHash('sha1'); [...js, css].forEach((f) => sum.update(readFileSync(f)))
  const v = sum.digest('hex').slice(0, 8)
  js.forEach((f) => writeFileSync(f, readFileSync(f, 'utf8').replace(/((?:from |import\()'\.\/[\w-]+\.js)'/g, `$1?v=${v}'`)))
  writeFileSync(html, readFileSync(html, 'utf8').replace(/((?:href|src)="[\w/-]*(?:style\.css|main\.js))"/g, `$1?v=${v}"`))
}
