// Порядок запуска: язык, живой луг, ролики на экране, появление блоков.
import { initLang, onLang, t } from './i18n.js?v=343d1d69'
import { initField } from './field.js?v=343d1d69'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
initLang()

const title = document.querySelector('h1'), made = title.querySelector('.made')
let field = null
try { field = initField(document.querySelector('.field'), () => t(window.WORDS)) } catch (e) { console.warn(e) }
onLang(() => {
  const w = t(window.WORDS)
  title.setAttribute('aria-label', t(window.MAKE) + ' ' + w.join(', ')); made.textContent = w[0]
  field?.relang()
  document.querySelectorAll('[data-wa]').forEach((a) => { a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent(t(window.HELLO)) })
})
// нет WebGL — слова просто сменяются текстом
let n = 0
if (!field && !still) setInterval(() => { const w = t(window.WORDS); made.textContent = w[++n % w.length] }, 3000)

const vis = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting && !still) v.play().catch(() => {}); else v.pause()
}), { threshold: 0.35 })
document.querySelectorAll('video[loop]').forEach((v) => vis.observe(v))
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.05 })
document.querySelectorAll('.in-view').forEach((e) => io.observe(e))
const reel = document.querySelector('.reel'), film = reel.querySelector('video')
reel.querySelector('.play').addEventListener('click', () => { reel.classList.add('on'); film.controls = true; film.play() })
import('./alive.js?v=343d1d69'); import('./promo.js?v=343d1d69')
