// Буквы заголовка толстеют рядом с курсором.
import { onLang, t } from './i18n.js?v=378658ca'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const h = document.querySelector('.alive')
let chars = [], spots = []
onLang(() => {
  h.setAttribute('aria-label', t(window.HEAD).join(' '))
  let n = 0
  h.replaceChildren(...t(window.HEAD).map((word) => {
    const w = document.createElement('span'); w.className = 'w'; w.ariaHidden = 'true'
    for (const ch of word) {
      const c = document.createElement('span'); c.className = 'c'; c.textContent = ch === ' ' ? '\u00a0' : ch
      c.style.setProperty('--n', n++); w.append(c)
    }
    return w
  }))
  chars = [...h.querySelectorAll('.c')]; measure()
})
// строка-рекордсмен занимает всю ширину, но три строки влезают в экран
function fitTitle() {
  h.style.fontSize = '100px'
  const widest = Math.max(...[...h.children].map((w) => [...w.children].reduce((a, c) => a + c.offsetWidth, 0)))
  const ka = document.documentElement.lang === 'ka'
  h.style.fontSize = Math.min(h.clientWidth / widest * 92, (innerHeight - 260) / (ka ? 3.5 : 3)) + 'px'
}
function measure() {
  fitTitle()
   spots = chars.map((c) => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + scrollY + r.height / 2, 500] }) }
addEventListener('resize', measure); document.fonts.ready.then(measure); setTimeout(measure, 1800)

let mx = null, my = 0, on = true
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mx = e.pageX; my = e.pageY } })
new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was && !still) requestAnimationFrame(tick) }).observe(h)
function tick(now) {
  const R = Math.max(220, innerWidth * 0.2)
  const x = mx ?? (Math.sin(now / 1700) * 0.5 + 0.5) * innerWidth, y = mx === null ? h.offsetTop + (Math.sin(now / 2600) * 0.4 + 0.5) * h.offsetHeight : my
  chars.forEach((c, i) => {
    const s = spots[i], k = Math.max(0, 1 - Math.hypot(s[0] - x, (s[1] - y) * 1.2) / R)
    s[2] += (360 + 540 * k * k * (3 - 2 * k) - s[2]) * 0.14
    c.style.fontVariationSettings = `"wght" ${Math.round(s[2])}`
  })
  if (on) requestAnimationFrame(tick)
}
if (!still) requestAnimationFrame(tick)
