// Объём: ползунок ведёт шторку между настоящими работами, вместе с фото меняются цена и время.
import { t, price, time, onLang } from './i18n.js?v=bf8bec3f'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches

export function initVolume({ levels, masters, basket }) {
  const root = document.querySelector('.volume'), range = root.querySelector('input'), pick = root.querySelector('.vol-pick')
  const stage = root.querySelector('.vol-stage'), shots = [...stage.querySelectorAll('img')], line = stage.querySelector('i'), steps = [...root.querySelectorAll('.vol-step')]
  const out = { name: root.querySelector('.vol-name'), gel: root.querySelector('.vol-gel'), min: root.querySelector('.vol-min'), work: root.querySelector('.vol-work'), post: root.querySelector('.vol-post') }
  const last = levels.length - 1
  let at = +range.value, i = Math.round(at), goal = at, gel = levels[i].gel, raf = 0

  const text = () => {
    const l = levels[i]
    out.name.textContent = t(l.name); out.min.textContent = l.min ? time(l.min) : ''; out.gel.textContent = price(Math.round(gel), levels[i].from !== 0)
    out.work.textContent = t(l.work) + (l.by ? '. ' + t(['Мастер', 'Artist', 'ოსტატი']) + ': ' + t(masters[l.by]) : ''); out.post.href = l.post
    range.setAttribute('aria-valuetext', `${t(l.name)}, ${price(l.gel, l.from !== 0)}`)
    steps.forEach((s, k) => s.setAttribute('aria-pressed', k === i))
    const has = basket.has('vol' + i)
    pick.setAttribute('aria-pressed', has); pick.textContent = has ? t(['Выбрано', 'Selected', 'არჩეულია']) : t(['Выбрать', 'Select', 'არჩევა'])
  }
  const paint = () => {
    const low = Math.min(last, Math.floor(at + 0.0001)), part = at - low
    shots.forEach((m, k) => {
      m.style.visibility = k === low || (k === low + 1 && part > 0.001) ? 'visible' : 'hidden'
      m.style.clipPath = k === low + 1 ? `inset(0 ${(1 - part) * 100}% 0 0)` : 'none'
    })
    line.style.left = part * 100 + '%'; line.style.opacity = part > 0.004 && part < 0.996 ? 1 : 0
    range.value = at; range.style.setProperty('--k', at / last)
    const n = Math.round(at)
    if (n !== i) { i = n; text() }
  }
  const run = () => {
    const d = goal - at, g = levels[i].gel - gel
    at = still || Math.abs(d) < 0.003 ? goal : at + d * 0.13
    gel = still || Math.abs(g) < 0.5 ? levels[i].gel : gel + g * 0.2
    paint(); out.gel.textContent = price(Math.round(gel), levels[i].from !== 0)
    raf = at !== goal || gel !== levels[i].gel ? requestAnimationFrame(run) : 0
  }
  const move = (to) => { goal = Math.max(0, Math.min(last, to)); if (!raf) raf = requestAnimationFrame(run) }
  const snap = () => move(Math.round(goal))

  range.addEventListener('input', () => { const v = +range.value; range.value = at; move(v) })
  for (const e of ['change', 'pointerup', 'pointercancel', 'blur']) range.addEventListener(e, snap)
  range.addEventListener('keydown', (e) => {
    const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -99, End: 99 }[e.key]
    if (s) { e.preventDefault(); move(Math.round(goal) + s) }
  })
  steps.forEach((s, k) => s.addEventListener('click', () => move(k)))
  // вести можно и прямо по фото; короткий тап — следующий объём
  let from = null
  stage.addEventListener('pointerdown', (e) => { from = { x: e.clientX, v: goal, far: false }; stage.setPointerCapture(e.pointerId) })
  stage.addEventListener('pointermove', (e) => {
    if (!from) return
    const d = (e.clientX - from.x) / stage.clientWidth
    if (Math.abs(d) > 0.02) from.far = true
    if (from.far) move(from.v + d * 3)
  })
  stage.addEventListener('pointerup', () => { if (!from) return; from.far ? snap() : move(i === last ? 0 : i + 1); from = null })
  stage.addEventListener('pointercancel', () => { from = null; snap() })
  stage.addEventListener('dragstart', (e) => e.preventDefault())

  pick.addEventListener('click', () => basket.toggle('vol' + i, levels[i], 'vol'))
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); shots.forEach((m) => { m.loading = 'eager' }) } }, { rootMargin: '900px' }).observe(stage)
  basket.on(text); onLang(text); paint()
}
