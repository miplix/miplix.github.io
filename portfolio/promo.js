// Ролик игры: два одинаковых плеера сменяют друг друга без рывка на повторе. Звук — отдельной дорожкой.
import { lang, onLang } from './i18n.js?v=343d1d69'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const FADE = 0.45
const box = document.querySelector('.promo'), films = [...box.querySelectorAll('video')], button = box.querySelector('.sound')
let now = 0, seen = false, near = false, file = '', tune = null

const play = (v) => v.play().catch(() => {})
const front = (i) => { now = i; films.forEach((v, k) => v.classList.toggle('on', k === i)) }
function load() {
  const f = 'media/sub30-' + (lang() === 'ru' ? 'ru' : 'en') // снят на русском и английском: грузинской странице — английский
  films.forEach((v) => { v.poster = f + '.webp' })
  if (!near || f === file) return
  file = f
  films.forEach((v) => { v.preload = 'auto'; v.src = f + '.mp4?2' })
  front(0); if (seen && !still) play(films[0])
  // прогреть второй плеер, чтобы повтор начинался с готового кадра
  if (!still) films[1].addEventListener('canplay', () => films[1].play().then(() => { if (now === 0) { films[1].pause(); films[1].currentTime = 0 } }).catch(() => {}), { once: true })
}
// второй плеер уже стоит на первом кадре: к концу первого он просто проступает
films.forEach((v, i) => {
  v.addEventListener('timeupdate', () => {
    if (i !== now || !v.duration || v.duration - v.currentTime > FADE) return
    const next = films[1 - i]
    next.currentTime = 0; play(next); front(1 - i)
    if (tune && !tune.paused) tune.currentTime = 0
  })
  v.addEventListener('ended', () => { if (i === now) { v.currentTime = 0; play(v) } else v.currentTime = 0 })
})
new IntersectionObserver(([e], io) => { if (e.isIntersecting) { near = true; io.disconnect(); load() } }, { rootMargin: '1200px' }).observe(box)
new IntersectionObserver(([e]) => {
  seen = e.isIntersecting
  if (seen && !still) play(films[now]); else { films.forEach((v) => v.pause()); tune?.pause(); button.setAttribute('aria-pressed', false) }
}, { threshold: 0.3 }).observe(box)
button.addEventListener('click', () => {
  tune ??= new Audio('media/sub30.m4a')
  if (!tune.paused) { tune.pause(); return button.setAttribute('aria-pressed', false) }
  films[now].currentTime = 0; play(films[now]); tune.currentTime = 0; tune.play().catch(() => {})
  button.setAttribute('aria-pressed', true)
})
onLang(load)
