// Движение страницы: появление при прокрутке, видео, лента фото, перелёт портрета в окно записи
const calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:860px)')
const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -4% 0px' })
export const watch = list => list.forEach(e => io.observe(e))

// Видео играет только на экране: телефон не греется, трафик не тратится зря
const films = new IntersectionObserver(l => l.forEach(({ target: v, isIntersecting: on }) => {
  if (on && !calm.matches) { if (v.dataset.lazy != null) { v.preload = 'auto'; delete v.dataset.lazy } v.play().catch(() => { /* экономия заряда: остаётся кадр */ }) } else v.pause()
}), { rootMargin: '25% 0px' })

function reel() {
  const box = document.querySelector('.works'), strip = box.querySelector('.reel')
  let far = 0, tick = 0
  const move = () => { tick = 0; if (!far) return; const p = Math.min(1, Math.max(0, (72 - box.getBoundingClientRect().top) / far)); strip.style.transform = `translate3d(${-p * far}px,0,0)` }
  const size = () => {
    const on = wide.matches && !calm.matches
    far = on ? Math.max(0, strip.scrollWidth - innerWidth) : 0
    box.style.setProperty('--long', on ? `calc(100vh + ${far}px)` : 'auto')
    strip.style.transform = ''; strip.style.width = wide.matches && calm.matches ? '100%' : ''; strip.style.overflowX = wide.matches && calm.matches ? 'auto' : ''
    move()
  }
  addEventListener('scroll', () => { tick ||= requestAnimationFrame(move) }, { passive: true })
  new ResizeObserver(size).observe(strip); addEventListener('resize', size)
  strip.querySelectorAll('img').forEach(i => { i.addEventListener('load', size) }); size()
}
export function motion() {
  document.querySelectorAll('.film').forEach(v => { v.muted = true; films.observe(v) })
  reel()
}
// from и to — функции: где портрет сейчас и где он окажется после change
export function fly(from, change, to) {
  if (!document.startViewTransition || calm.matches) return change()
  const a = from(); if (a) a.style.viewTransitionName = 'pet'
  const run = document.startViewTransition(() => { if (a) a.style.viewTransitionName = ''; change(); const b = to(); if (b) b.style.viewTransitionName = 'pet' })
  run.finished.finally(() => { const b = to(); if (b) b.style.viewTransitionName = '' })
}
