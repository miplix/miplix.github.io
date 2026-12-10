// Главный экран: глаз открывается при загрузке, моргает и показывает следующую работу.
import { lash, quad, fit, wind, loop, lerp, clamp, ease, rnd, still } from './lash.js'
import { t, onLang } from './i18n.js'

export function initHero({ looks, masters, theme }) {
  const box = document.querySelector('.eye'), canvas = box.querySelector('canvas')
  const cap = box.querySelector('.eye-cap'), dots = [...box.querySelectorAll('.eye-dots i')]
  const imgs = looks.map((l, i) => { const m = new Image(); if (i === 0) m.fetchPriority = 'high'; m.src = `img/${l.img}.webp`; m.onerror = () => { m.onerror = null; setTimeout(() => { m.src = `img/${l.img}.webp?2` }, 1500) }; return m })
  const gust = wind(document.querySelector('.hero'))
  const N = 58
  let cur = 0, open = 0, grow = 0, phase = 'grow', t0 = 0, next = null

  const caption = () => {
    cap.textContent = t(['Мастер', 'Artist', 'ოსტატი']) + ': ' + t(masters[looks[cur].by])
    dots.forEach((d, i) => d.classList.toggle('on', i === cur))
  }
  const go = (p, now) => { phase = p; t0 = now }
  // фото, которое не загрузилось, пропускаем
  const after = (i) => { for (let k = 1; k < looks.length; k++) { const j = (i + k) % looks.length; if (!imgs[j].complete || imgs[j].naturalWidth) return j } return i }
  const blink = () => { if (phase === 'wait') { next = after(cur); phase = 'close'; t0 = performance.now() } }

  function step(now) {
    const dt = now - t0
    if (phase === 'grow') { grow = clamp(dt / 1100, 0, 1); if (grow === 1 && imgs[0].complete) go('open', now) }
    if (phase === 'open') { open = ease(clamp(dt / 750, 0, 1)); if (dt > 750) go('wait', now) }
    if (phase === 'wait' && dt > 4200) blink()
    if (phase === 'close') {
      open = 1 - clamp(dt / 170, 0, 1)
      if (dt > 200 && imgs[next].complete) { if (!imgs[next].naturalWidth) next = after(next); cur = next; caption(); go('open', now) }
    }
  }

  function draw(now) {
    if (!t0) t0 = now
    if (still) { open = grow = 1 } else step(now)
    const { c, w, h } = fit(canvas)
    c.clearRect(0, 0, w, h)
    const a = Math.min(w * 0.445, h * 0.8), cx = w * 0.475, cy = h * 0.6
    const up = a * 0.98, low = a * 0.62 // высота опорных точек дуг
    const x0 = cx - a, x1 = cx + a, y0 = cy + a * 0.05, y1 = cy - a * 0.05
    const qy = lerp(cy + low, cy - up, open), ly = cy + low
    c.save()
    c.beginPath(); c.moveTo(x0, y0)
    c.quadraticCurveTo(cx, qy, x1, y1); c.quadraticCurveTo(cx, ly, x0, y0)
    c.clip()
    const m = imgs[cur], l = looks[cur]
    if (m.complete && m.naturalWidth) {
      const bw = a * 2, bh = (up + low) / 2 * 1.04, z = 1 + (phase === 'wait' ? 0.03 * clamp((now - t0) / 4200, 0, 1) : 0)
      const sw = l.w * m.naturalWidth / z, sh = sw * bh / bw
      const sx = clamp(l.cx * m.naturalWidth - sw / 2, 0, m.naturalWidth - sw)
      const sy = clamp(l.cy * m.naturalHeight - sh / 2, 0, m.naturalHeight - sh)
      c.drawImage(m, sx, sy, sw, sh, x0, cy - up / 2 - bh * 0.02, bw, bh)
    }
    c.restore()
    // ресницы: закрыто — смотрят вниз, открыто — вверх; в середине пути укорачиваются, как в жизни
    const gx = gust.step(), dir = lerp(1, -1, open), short = Math.max(0.16, Math.abs(dir))
    for (let i = 0; i < N; i++) {
      const k = 0.035 + 0.93 * (i / (N - 1)), f = k * 2 - 1
      const g = ease(clamp(grow * 2.1 - Math.abs(f + 1) * 0.55, 0, 1)); if (!g) continue
      const x = quad(x0, cx, x1, k), y = quad(y0, qy, y1, k), r = rnd(i)
      const L = a * (0.15 + 0.17 * Math.pow(k, 1.5)) * (0.7 + 0.5 * r) * short * g
      const breath = still ? 0 : Math.sin(now / 1500 + i * 0.35) * 0.018
      const splay = f * 0.82 + 0.1 + gx * (0.6 + r * 0.8) + breath + (r - 0.5) * 0.12
      const ang = dir > 0 ? Math.PI / 2 - splay : -Math.PI / 2 + splay
      const gr = c.createLinearGradient(x, y, x + Math.cos(ang) * L, y + Math.sin(ang) * L)
      gr.addColorStop(0, theme.accentDeep); gr.addColorStop(0.42, theme.accent)
      gr.addColorStop(k > 0.62 ? 0.8 : 1, k > 0.62 ? theme.accentTip : theme.accent)
      lash(c, x, y, ang, L, a * 0.0125, (dir > 0 ? -1 : 1) * clamp(f * 0.42 + 0.1, -0.16, 0.34), gr)
    }
    // тонкая линия века
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, qy, x1, y1)
    c.strokeStyle = theme.accentDeep; c.lineWidth = Math.max(1.5, a * 0.006); c.stroke()
  }
  box.addEventListener('click', () => { if (still) { cur = after(cur); caption(); requestAnimationFrame(draw) } else blink() })
  onLang(caption)
  imgs.forEach((m) => m.addEventListener('load', () => still && requestAnimationFrame(draw)))
  loop(canvas, draw)
}
