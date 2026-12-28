// Карта района: рисуется из img/map.json (OpenStreetMap). Тянуть, щипок, колесо, кнопки. Единица мира — дециметр от северо-западного угла
import { t } from './i18n.js'

const LAND = '#171d2a', C = { sand: '#2b2c33', green: '#1c332f', pitch: '#28564a', water: '#1d3a55', house: '#2a344a' }
const ROAD = [['foot', 28, '#262f42'], ['small', 60, '#36425c'], ['mid', 80, '#435273'], ['main', 105, '#506189']]
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const T0 = 41.6462, L0 = 41.6095, KX = 1113200 * Math.cos(41.64 * Math.PI / 180), KY = 1111320
export const world = ([lat, lon]) => [(lon - L0) * KX, (T0 - lat) * KY]
const ease = (k) => (k < .5 ? 4 * k * k * k : 1 - (2 - 2 * k) ** 3 / 2)

function unpack(a) { const p = [[a[0], a[1]]]; for (let i = 2; i < a.length; i += 2) { const q = p[p.length - 1]; p.push([q[0] + a[i], q[1] + a[i + 1]]) } return p }
// видимая часть отрезка
function clip([a, b], [c, d], w, h) {
  let u = 0, v = 1; const dx = c - a, dy = d - b
  for (const [p, q] of [[-dx, a - 14], [dx, w - 14 - a], [-dy, b - 14], [dy, h - 14 - b]]) { if (!p) { if (q < 0) return null; continue } const r = q / p; if (p < 0) u = Math.max(u, r); else v = Math.min(v, r) }
  return u < v ? [[a + dx * u, b + dy * u], [a + dx * v, b + dy * v]] : null
}
function shape(list, close) {
  const s = new Path2D()
  for (const a of list) { unpack(a).forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); if (close) s.closePath() }
  return s
}

// след лапы, пальцы вперёд по ходу; центр в нуле, ширина 22
const PAW = () => { const s = new Path2D(); for (const [x, y, a, b] of [[0, 5, 6.6, 5.2], [-8.5, .5, 2.7, 3], [-3.5, -5, 2.9, 3.3], [3.5, -5, 2.9, 3.3], [8.5, .5, 2.7, 3]]) { s.moveTo(x + a, y); s.ellipse(x, y, a, b, 0, 0, 7) } return s }
const soft = (p) => [p[0], ...p.slice(1).flatMap((q, i) => [[p[i][0] * .75 + q[0] * .25, p[i][1] * .75 + q[1] * .25], [p[i][0] * .25 + q[0] * .75, p[i][1] * .25 + q[1] * .75]]), p[p.length - 1]] // скруглить углы

export function createMap(box, onView) {
  const cv = box.querySelector('canvas'), g = cv.getContext('2d'), MAX = 1.1
  let data = null, W = 0, H = 0, R = 1, x = 0, y = 0, s = .1, raf = 0, fly = 0, marked = null, touched = false
  const min = () => Math.max(W / data.w, H / data.h, .035)
  const clamp = () => {
    s = Math.min(MAX, Math.max(min(), s))
    x = Math.min(data.w - W / 2 / s, Math.max(W / 2 / s, x)); y = Math.min(data.h - H / 2 / s, Math.max(H / 2 / s, y))
  }
  const at = ([a, b]) => [(a - x) * s + W / 2, (b - y) * s + H / 2]
  const later = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; paint() }) }

  function paint() {
    if (!data || !W) return
    clamp()
    g.setTransform(R, 0, 0, R, 0, 0); g.fillStyle = LAND; g.fillRect(0, 0, W, H)
    g.setTransform(R * s, 0, 0, R * s, R * (W / 2 - x * s), R * (H / 2 - y * s))
    for (const k of ['sand', 'green', 'water', 'pitch']) { g.fillStyle = C[k]; g.fill(data.sh[k]) }
    g.lineCap = g.lineJoin = 'round'
    if (s > .16) { g.strokeStyle = '#33405a'; g.lineWidth = 1.2 / s; g.setLineDash([4 / s, 4 / s]); g.stroke(data.sh.path); g.setLineDash([]) }
    for (const [k, w, c] of ROAD) if (k !== 'foot' || s > .07) { g.strokeStyle = c; g.lineWidth = Math.max(w, 1.6 / s); g.stroke(data.sh[k]) }
    g.fillStyle = C.house; g.fill(data.sh.house); if (s > .12) { g.strokeStyle = '#3b4863'; g.lineWidth = 1 / s; g.stroke(data.sh.house) }
    for (const m of data.marks) { const on = m.id === marked; g.fillStyle = on ? '#4d6fb5' : '#3a4f7e'; g.fill(m.sh); g.strokeStyle = on ? '#b9cdfb' : '#6f8cc9'; g.lineWidth = (on ? 2 : 1.4) / s; g.stroke(m.sh) }
    onView({ at, s, W }); data.marks.forEach(trail); labels()
  }

  // дорожка из лапок от улицы к двери: шаг ровный при любом масштабе, у двери стрелка
  function trail(m) {
    m.path = []; if (s < .06) return
    const p = m.way.map(at).reverse(), size = Math.min(19, 9 + s * 18), step = size * 1.02, [ex, ey] = p[0]
    let left = size * 1.85, side = 1
    for (let i = 1; i < p.length; i++) {
      const [ax, ay] = p[i - 1], [bx, by] = p[i], len = Math.hypot(bx - ax, by - ay), r = Math.atan2(ay - by, ax - bx)
      for (; left <= len; left += step, side = -side) {
        const k = left / len, a = ax + (bx - ax) * k - Math.sin(r) * side * size * .36, b = ay + (by - ay) * k + Math.cos(r) * side * size * .36
        g.setTransform(R, 0, 0, R, R * a, R * b); g.rotate(r + Math.PI / 2); g.scale(size / 22, size / 22)
        g.lineWidth = 5.5; g.strokeStyle = '#0d1016'; g.stroke(data.paw); g.fillStyle = '#ffd08a'; g.fill(data.paw); m.path.push([a, b, size, size])
      }
      left -= len
    }
    const [qx, qy] = p.find((q) => Math.hypot(q[0] - ex, q[1] - ey) > 8) || p[1], w = Math.atan2(ey - qy, ex - qx), h = (q) => [ex - size * .75 * Math.cos(w + q), ey - size * .75 * Math.sin(w + q)]
    g.setTransform(R, 0, 0, R, 0, 0); g.beginPath(); g.moveTo(...h(.65)); g.lineTo(ex, ey); g.lineTo(...h(-.65))
    for (const [l, c] of [[size * .5, '#0d1016'], [size * .28, '#ffd08a']]) { g.lineWidth = l; g.strokeStyle = c; g.stroke() }
    m.path.push([ex, ey, 26, 26])
  }

  function labels() {
    const used = [], font = getComputedStyle(box).fontFamily
    const hit = (a, b, w, h) => a - w / 2 < 4 || a + w / 2 > W - 4 || b - h / 2 < 4 || b + h / 2 > H - 4 || used.some((u) => Math.abs(u[0] - a) < (u[2] + w) / 2 + 5 && Math.abs(u[1] - b) < (u[3] + h) / 2 + 3)
    const free = (a, b, w, h) => !hit(a, b, w, h) && used.push([a, b, w, h])
    const along = (a, b, w, r) => { // наклонная подпись занимает не весь прямоугольник, а цепочку квадратиков
      const n = Math.ceil(w / 16), l = Array.from({ length: n + 1 }, (_, k) => [a + Math.cos(r) * w * (k / n - .5), b + Math.sin(r) * w * (k / n - .5), 14, 14])
      return !l.some((q) => hit(...q)) && used.push(...l)
    }
    const write = (text, color, size, weight, a, b, turn) => { g.setTransform(R, 0, 0, R, R * a, R * b); if (turn) g.rotate(turn); g.font = `${weight} ${size}px ${font}`; g.strokeStyle = LAND; g.lineWidth = 3.5; g.lineJoin = 'round'; g.strokeText(text, 0, 0); g.fillStyle = color; g.fillText(text, 0, 0) }
    g.textAlign = 'center'; g.textBaseline = 'middle'
    for (const m of data.marks) { const [a, b] = at(m.door); used.push([a, b - 48, 56, 96], ...(m.path || []), [a + (m.dx || 0), b - (m.id === marked ? 109 : 84), m.w || 160, 36]) }
    used.push([80, H - 30, 160, 52], [W - 85, H - 22, 170, 30])
    for (const [px, py, name, from, kind] of data.p) {
      if (s < from) continue
      const [a, b] = at([px, py]), size = kind === 2 ? 15 : 14; g.font = `500 ${size}px ${font}`
      const w = g.measureText(t(name)).width, dx = kind === 1 ? -w / 2 - 11 : 0
      if (!free(a + dx, b, w, size + 4)) continue
      if (kind === 1) { g.setTransform(R, 0, 0, R, R * a, R * b); g.beginPath(); g.arc(0, 0, 4.5, 0, 7); g.fillStyle = '#ffd08a'; g.fill(); g.lineWidth = 2; g.strokeStyle = LAND; g.stroke() }
      write(t(name), kind === 2 ? '#8fb6dd' : kind === 1 ? '#ffe2b8' : '#c4ccdc', size, 500, a + dx, b, 0)
    }
    if (s > .055) for (const [name, lines] of data.s) {
      const size = s > .25 ? 15 : 13; g.font = `500 ${size}px ${font}`; const w = g.measureText(t(name)).width; let put = []
      for (const l of lines) { // самый ровный кусок улицы, куда влезает имя
        for (let k = 1; k < l.length; k++) {
          const c = clip(at(l[k - 1]), at(l[k]), W, H); if (!c) continue; const [p, q] = c, len = Math.hypot(q[0] - p[0], q[1] - p[1]); if (len < w * .85) continue
          let r = Math.atan2(q[1] - p[1], q[0] - p[0]); if (r > Math.PI / 2) r -= Math.PI; if (r <= -Math.PI / 2) r += Math.PI
          const n = Math.max(1, Math.floor(len / (w * 1.3)))
          for (const j of [...Array(n).keys()].sort((u, v) => Math.abs(u - (n - 1) / 2) - Math.abs(v - (n - 1) / 2))) { // место занято меткой — пробуем соседнее; длинная улица подписана не раз
            const f = (j + .5) / n, a = p[0] + (q[0] - p[0]) * f, b = p[1] + (q[1] - p[1]) * f
            if (put.some((u) => Math.hypot(u[0] - a, u[1] - b) < 330) || !along(a, b, w, r)) continue
            put.push([a, b]); write(t(name), '#dbe3f3', size, 500, a, b, r)
          }
        }
      }
    }
    if (s > .28) for (const [a0, b0, num] of data.n) { const [a, b] = at([a0, b0]); if (free(a, b, 24, 14)) write(num, '#8693ad', 12, 400, a, b, 0) }
  }

  const stop = () => { cancelAnimationFrame(fly); fly = 0 }
  function to(px, py, z, ms = 1300) {
    if (!data) return
    stop(); z = Math.min(MAX, Math.max(min(), z)); const a = [x, y, s], t0 = performance.now()
    if (still || !ms) { x = px; y = py; s = z; return later() }
    const far = Math.hypot(px - x, py - y) * Math.min(s, z) > W * .8, low = Math.max(min(), Math.min(s, z) * .55)
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms), e = ease(k), l = Math.log(a[2]) + (Math.log(z) - Math.log(a[2])) * e
      s = Math.exp(far ? l + (Math.log(low) - Math.log(Math.sqrt(a[2] * z))) * Math.sin(Math.PI * e) * .8 : l); x = a[0] + (px - a[0]) * e; y = a[1] + (py - a[1]) * e
      paint(); fly = k < 1 ? requestAnimationFrame(step) : 0
    }
    fly = requestAnimationFrame(step)
  }
  const zoom = (f, a = W / 2, b = H / 2, ms = 0) => { // точка под пальцем остаётся на месте
    const z = Math.min(MAX, Math.max(min(), s * f)), wx = x + (a - W / 2) / s, wy = y + (b - H / 2) / s
    if (ms) return to(wx - (a - W / 2) / z, wy - (b - H / 2) / z, z, ms)
    s = z; x = wx - (a - W / 2) / s; y = wy - (b - H / 2) / s; later()
  }

  const F = new Map(); let moved = 0, vx = 0, vy = 0, last = 0, hot = false
  const spot = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
  box.addEventListener('pointerdown', (e) => { if (!data || e.button || e.target.closest('.zoom-map,a')) return; stop(); hot = true; if (!F.size) moved = 0; F.set(e.pointerId, spot(e)); vx = vy = 0 })
  addEventListener('pointermove', (e) => {
    const p = F.get(e.pointerId); if (!p) return
    const q = spot(e), dx = q[0] - p[0], dy = q[1] - p[1]
    if (F.size === 2) {
      const o = [...F].find(([id]) => id !== e.pointerId)[1], was = Math.hypot(p[0] - o[0], p[1] - o[1]), now = Math.hypot(q[0] - o[0], q[1] - o[1])
      x -= dx / 2 / s; y -= dy / 2 / s; moved = 99; if (was > 8) zoom(now / was, (q[0] + o[0]) / 2, (q[1] + o[1]) / 2)
    } else { moved += Math.hypot(dx, dy); if (moved < 5) return F.set(e.pointerId, q); box.classList.add('drag'); x -= dx / s; y -= dy / s; const n = performance.now(), d = Math.max(8, n - last); vx = dx / d * .6 + vx * .4; vy = dy / d * .6 + vy * .4; last = n }
    F.set(e.pointerId, q); touched = true; later()
  })
  const up = (e) => {
    if (!F.delete(e.pointerId) || F.size) return
    box.classList.remove('drag')
    if (still || performance.now() - last > 60 || Math.hypot(vx, vy) < .15) return
    let t = performance.now(); const glide = (n) => { const d = Math.min(40, n - t); t = n; x -= vx * d / s; y -= vy * d / s; const f = Math.exp(-d / 260); vx *= f; vy *= f; paint(); fly = Math.hypot(vx, vy) > .02 ? requestAnimationFrame(glide) : 0 }
    stop(); fly = requestAnimationFrame(glide)
  }
  addEventListener('pointerup', up); addEventListener('pointercancel', up)
  box.addEventListener('click', (e) => { if (moved > 5) { e.stopPropagation(); e.preventDefault(); moved = 0 } }, true) // тянули, а не нажимали
  box.addEventListener('dblclick', (e) => { if (data && !e.target.closest('button,a')) zoom(2, ...spot(e), 350) })
  box.addEventListener('pointerleave', () => { if (!F.size) hot = false })
  box.addEventListener('wheel', (e) => { if (!data || !(hot || e.ctrlKey || e.metaKey)) return; e.preventDefault(); stop(); touched = true; zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * (e.ctrlKey ? .012 : .004)), ...spot(e)) }, { passive: false })
  // щипок на тачпаде в Safari на Mac (пальцы на экране уже посчитаны выше)
  let was = 1
  box.addEventListener('gesturestart', (e) => { e.preventDefault(); was = 1; stop() })
  box.addEventListener('gesturechange', (e) => { e.preventDefault(); if (data && !F.size) { touched = true; zoom(e.scale / was, ...spot(e)); was = e.scale } })

  const size = () => { const w = box.clientWidth, h = box.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (w === W && h === H && r === R) return false; W = w; H = h; R = r; cv.width = Math.round(W * R); cv.height = Math.round(H * R); return true }
  // показать точки целиком: сверху место под метку
  const fit = (pts, z, side, ms) => {
    const X = pts.map((p) => p[0]), Y = pts.map((p) => p[1]), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Y), d = Math.max(...Y)
    const k = Math.max(min(), Math.min(z, (W - 2 * side) / (b - a), (H - 90) / (d - c), ...pts.filter((p) => p.tip).map((p) => (H - 175) / Math.max(1, d - p[1]))))
    const top = Math.min(c, ...pts.filter((p) => p.tip).map((p) => p[1] - 132 / k))
    to((a + b) / 2, (top + d) / 2, k, ms)
  }
  return {
    size, fit, zoom: (f) => { touched = true; zoom(f, W / 2, H / 2, 350) }, redraw: later, ready: () => !!data, touched: () => touched, marks: () => data.marks,
    mark(id) { marked = id; later() },
    async load(url, doors) {
      const j = await (await fetch(url)).json(), sh = {}
      for (const k in j.d) sh[k] = shape(j.d[k], !/foot|small|mid|main|path/.test(k))
      j.s = j.s.map(([n, l]) => [n, l.map(unpack)])
      data = { ...j, sh, paw: PAW(), marks: j.m.map((m) => ({ ...m, door: world(doors[m.id]), way: soft(soft(unpack(m.way))), wall: unpack(m.house), sh: shape([m.house], true) })) }; size()
    },
  }
}
