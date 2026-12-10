// Главный экран: настоящие работы студии сменяют друг друга плавной шторкой.
import { t, onLang } from './i18n.js'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const PAUSE = 6500

export function initHero({ looks, masters }) {
  const box = document.querySelector('.looks'), shots = [...box.querySelectorAll('.shot')]
  const cap = box.querySelector('.looks-cap'), dots = [...box.querySelectorAll('.looks-dots button')]
  let cur = 0, timer = 0, seen = true

  const caption = () => {
    cap.textContent = t(['Мастер', 'Artist', 'ოსტატი']) + ': ' + t(masters[looks[cur].by])
    dots.forEach((d, i) => d.setAttribute('aria-current', i === cur))
  }
  const ready = (i) => { const m = shots[i].querySelector('img'); m.loading = 'eager'; return m.complete && m.naturalWidth > 0 }
  const show = (i) => {
    if (i === cur) return
    shots.forEach((s, k) => { s.classList.toggle('under', k === cur); s.classList.toggle('on', k === i) })
    cur = i; caption()
    ready((cur + 1) % shots.length) // следующее фото грузим заранее
  }
  // фото, которое не загрузилось, пропускаем
  const next = () => { for (let k = 1; k < shots.length; k++) { const i = (cur + k) % shots.length; if (ready(i)) return show(i) } }
  const run = () => { clearInterval(timer); if (!still && seen && !document.hidden) timer = setInterval(next, PAUSE) }

  dots.forEach((d, i) => d.addEventListener('click', () => { ready(i); show(i); run() }))
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run() }).observe(box)
  document.addEventListener('visibilitychange', run)
  addEventListener('load', () => ready(1))
  onLang(caption)
}
