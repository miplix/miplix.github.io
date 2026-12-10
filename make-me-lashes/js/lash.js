// Рисование ресниц: одна ресница, кривая века, пружина «ветра».
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches
export const lerp = (a, b, k) => a + (b - a) * k
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export const ease = (k) => 1 - Math.pow(1 - k, 3)
// повторяемая «случайность», чтобы ресницы не прыгали между кадрами
export const rnd = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s) }

// Сужающаяся к кончику дуга. angle — куда растёт, curl — изгиб поперёк.
export function lash(c, x, y, angle, len, width, curl, fill) {
  const dx = Math.cos(angle), dy = Math.sin(angle), px = -dy, py = dx
  const tx = x + dx * len + px * curl * len, ty = y + dy * len + py * curl * len
  const mx = x + dx * len * 0.58 - px * curl * len * 0.1, my = y + dy * len * 0.58 - py * curl * len * 0.1
  const w = width / 2
  c.beginPath()
  c.moveTo(x - px * w, y - py * w)
  c.quadraticCurveTo(mx - px * w * 0.7, my - py * w * 0.7, tx, ty)
  c.quadraticCurveTo(mx + px * w * 0.7, my + py * w * 0.7, x + px * w, y + py * w)
  c.fillStyle = fill
  c.fill()
}

export const quad = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c

// Холст под размер блока, чёткий, но не тяжелее 2x
export function fit(canvas) {
  const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2)
  const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height))
  if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
    canvas.width = Math.round(w * d); canvas.height = Math.round(h * d)
  }
  const c = canvas.getContext('2d')
  c.setTransform(d, 0, 0, d, 0, 0)
  return { c, w, h }
}

// Ветер от курсора, пальца и прокрутки: толчок гаснет пружиной
export function wind(el) {
  const s = { v: 0, x: 0 }
  let last = null
  const push = (d) => { s.v += clamp(d, -40, 40) * 0.0016 }
  el.addEventListener('pointermove', (e) => { if (last !== null) push(e.clientX - last); last = e.clientX })
  el.addEventListener('pointerleave', () => { last = null })
  let sy = scrollY
  addEventListener('scroll', () => { push((scrollY - sy) * 0.35); sy = scrollY }, { passive: true })
  s.step = () => { s.v += -s.x * 0.035; s.v *= 0.93; s.x = clamp(s.x + s.v, -0.5, 0.5); return s.x }
  return s
}

// Кадры идут, только пока блок на экране
export function loop(el, draw) {
  let on = false, id = 0
  const tick = (now) => { draw(now); id = on && !still ? requestAnimationFrame(tick) : 0 }
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting
    if (on && !id) id = requestAnimationFrame(tick)
  }).observe(el)
  new ResizeObserver(() => { if (!id || still) requestAnimationFrame(draw) }).observe(el)
}
