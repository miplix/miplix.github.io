// Буквы толстеют рядом с курсором, ролики крутятся только на экране.
import { initLang, lang, onLang, t } from './i18n.js'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const h1 = document.querySelector('h1')
let chars = [], spots = []
initLang()
onLang(() => {
  h1.setAttribute('aria-label', t(window.HEAD).join(' '))
  let n = 0
  h1.replaceChildren(...t(window.HEAD).map((word) => {
    const w = document.createElement('span'); w.className = 'w'; w.ariaHidden = 'true'
    for (const ch of word) {
      const c = document.createElement('span'); c.className = 'c'; c.textContent = ch === ' ' ? '\u00a0' : ch
      c.style.setProperty('--n', n++); w.append(c)
    }
    return w
  }))
  chars = [...h1.querySelectorAll('.c')]; measure()
})
// строка-рекордсмен занимает всю ширину, но три строки влезают в экран
function fitTitle() {
  h1.style.fontSize = '100px'
  const widest = Math.max(...[...h1.children].map((w) => [...w.children].reduce((a, c) => a + c.offsetWidth, 0)))
  const ka = document.documentElement.lang === 'ka'
  h1.style.fontSize = Math.min(h1.clientWidth / widest * 92, (innerHeight - 380) / (ka ? 3.5 : 3)) + 'px'
}
function measure() {
  fitTitle()
   spots = chars.map((c) => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + scrollY + r.height / 2, 500] }) }
addEventListener('resize', measure); document.fonts.ready.then(measure); setTimeout(measure, 1800)

let mx = null, my = 0, on = true
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mx = e.pageX; my = e.pageY } })
new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was && !still) requestAnimationFrame(tick) }).observe(h1)
function tick(now) {
  const R = Math.max(220, innerWidth * 0.2)
  const x = mx ?? (Math.sin(now / 1700) * 0.5 + 0.5) * innerWidth, y = mx === null ? h1.offsetTop + (Math.sin(now / 2600) * 0.4 + 0.5) * h1.offsetHeight : my
  chars.forEach((c, i) => {
    const s = spots[i], k = Math.max(0, 1 - Math.hypot(s[0] - x, (s[1] - y) * 1.2) / R)
    s[2] += (360 + 540 * k * k * (3 - 2 * k) - s[2]) * 0.14
    c.style.fontVariationSettings = `"wght" ${Math.round(s[2])}`
  })
  if (on) requestAnimationFrame(tick)
}
if (!still) requestAnimationFrame(tick)

const vis = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting && !still) v.play().catch(() => {}); else v.pause()
}), { threshold: 0.35 })
document.querySelectorAll('video[loop]').forEach((v) => vis.observe(v))
// ролик игры снят на русском и английском: грузинской странице — английский
const promo = document.querySelector('[data-by-lang]'), sound = document.querySelector('.sound')
onLang(() => {
  const f = promo.dataset.byLang + (lang() === 'ru' ? 'ru' : 'en')
  promo.poster = f + '.webp'; promo.src = f + '.mp4'
  if (!still) promo.play().catch(() => {})
})
sound.addEventListener('click', () => {
  promo.muted = !promo.muted; sound.setAttribute('aria-pressed', !promo.muted)
  if (!promo.muted) { promo.currentTime = 0; promo.play() }
})
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.05 })
document.querySelectorAll('.in-view').forEach((e) => io.observe(e))
const reel = document.querySelector('.reel'), film = reel.querySelector('video')
reel.querySelector('.play').addEventListener('click', () => { reel.classList.add('on'); film.controls = true; film.play() })
