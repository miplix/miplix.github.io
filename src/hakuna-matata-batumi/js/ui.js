// Появление блоков, лента работ, просмотр фото
import { t, byline, onLang } from './i18n.js'

export function initReveal() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target) }
  }), { rootMargin: '0px 0px -8%', threshold: 0.08 })
  document.querySelectorAll('.rise, .lid').forEach((e) => {
    const r = e.getBoundingClientRect() // уже на экране (страницу обновили посередине) — показываем сразу, без выезда
    if (r.bottom > 0 && r.top < innerHeight) e.classList.add('in', 'at-once')
    else io.observe(e)
  })
}

export function initWorks(site) {
  const strip = document.querySelector('.strip'), tiles = [...strip.querySelectorAll('.tile')]
  // лента подъехала к экрану: грузим все фото разом, чтобы при быстром листании не было пустых мест
  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    near.disconnect(); strip.querySelectorAll('img').forEach((m) => { m.loading = 'eager' })
  }, { rootMargin: '600px' })
  near.observe(strip)
  const chips = [...document.querySelectorAll('[data-by]')], box = document.querySelector('.zoom')
  const pic = box.querySelector('img'), who = box.querySelector('p')
  let at = 0
  const shown = () => tiles.filter((x) => !x.hidden && !x.classList.contains('gone'))

  const filter = (by) => {
    const run = () => {
      tiles.forEach((x) => { x.hidden = by !== 'all' && x.dataset.m !== by })
      chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.by === by))
      strip.scrollLeft = 0
    }
    document.startViewTransition ? document.startViewTransition(run) : run()
    tiles.forEach((x) => x.classList.add('in'))
  }
  chips.forEach((c) => c.addEventListener('click', () => filter(c.dataset.by)))
  document.querySelectorAll('[data-works]').forEach((a) => a.addEventListener('click', () => filter(a.dataset.works)))
  // мышью ленту тянут, как пальцем; после протяжки клик по фото не открывает просмотр
  let drag = null, moved = false
  strip.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button) return
    drag = { x: e.clientX, left: strip.scrollLeft }; moved = false
  })
  addEventListener('pointermove', (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x
    if (!moved && Math.abs(dx) > 6) { moved = true; strip.classList.add('drag', 'free') }
    if (moved) strip.scrollLeft = drag.left - dx
  })
  addEventListener('pointerup', () => { drag = null; strip.classList.remove('drag') })
  strip.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false } }, true)
  strip.addEventListener('dragstart', (e) => e.preventDefault())

  const show = (i) => {
    const s = shown(); at = (i + s.length) % s.length
    pic.src = `img/${s[at].dataset.img}.webp?v=${V}`
    pic.alt = who.textContent = byline(site, s[at].dataset.m)
    pic.style.animation = 'none'; void pic.offsetWidth; pic.style.animation = ''
  }
  tiles.forEach((x) => x.addEventListener('click', () => { show(shown().indexOf(x)); box.showModal() }))
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]')
    b ? show(at + +b.dataset.step) : e.target !== pic && box.close()
  })
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1) })
}
