// След указателя: сетка «куда примято» и «насколько тёплое». Пружинит и остывает само.
// Если мыши нет, по полю гуляет невидимый гость, чтобы оно жило и на телефоне.
export function createTrail({ cols = 96, rows = 54, spring = 60, damp = 7, cool = 0.9, radius = 0.1, push = 9 } = {}) {
  const n = cols * rows, dx = new Float32Array(n), dy = new Float32Array(n), vx = new Float32Array(n), vy = new Float32Array(n), heat = new Float32Array(n)
  const data = new Uint8Array(n * 4)
  let px = null, py = 0, last = -1e9, clock = 0, gx = null, gy = 0

  function splat(x, y, mx, my, aspect, power) {
    const R = radius * cols, x0 = x * cols, y0 = y * rows, ky = cols / rows / aspect // круг на экране, а не в сетке
    const a = Math.max(0, Math.floor(x0 - R)), b = Math.min(cols - 1, Math.ceil(x0 + R))
    const c = Math.max(0, Math.floor(y0 - R / ky)), d = Math.min(rows - 1, Math.ceil(y0 + R / ky))
    for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) {
      const ex = i + 0.5 - x0, ey = (j + 0.5 - y0) * ky, r = Math.hypot(ex, ey) / R
      if (r >= 1) continue
      const k = (1 - r * r) ** 2 * power, q = j * cols + i, u = r * R + 0.001
      // трава ложится и по ходу, и в стороны от ноги
      vx[q] += (mx * 26 + ex / u * 0.9) * k * push; vy[q] += (my * 26 + ey / u * 0.9) * k * push
      heat[q] = Math.min(1, heat[q] + k * 0.5)
    }
  }
  return {
    cols, rows, data,
    move(x, y, aspect) {
      const now = performance.now()
      if (px !== null && now - last < 250) {
        const len = Math.hypot(x - px, y - py), steps = Math.min(12, Math.ceil(len / (radius * 0.4)) || 1)
        for (let s = 1; s <= steps; s++) splat(px + (x - px) * s / steps, py + (y - py) * s / steps, (x - px) / steps, (y - py) / steps, aspect, 1 / Math.sqrt(steps))
      }
      px = x; py = y; last = now
    },
    step(dt, aspect) {
      dt = Math.min(dt, 0.033); clock += dt
      if (performance.now() - last > 2600) {
        const x = 0.5 + 0.42 * Math.sin(clock * 0.53) * Math.cos(clock * 0.17), y = 0.5 + 0.3 * Math.sin(clock * 0.81 + 1)
        if (gx !== null) splat(x, y, x - gx, y - gy, aspect, 0.42)
        gx = x; gy = y
      } else gx = null
      const f = Math.exp(-damp * dt), g = Math.exp(-cool * dt)
      for (let q = 0, o = 0; q < n; q++, o += 4) {
        vx[q] = (vx[q] - dx[q] * spring * dt) * f; vy[q] = (vy[q] - dy[q] * spring * dt) * f
        dx[q] = Math.max(-1, Math.min(1, dx[q] + vx[q] * dt)); dy[q] = Math.max(-1, Math.min(1, dy[q] + vy[q] * dt))
        heat[q] *= g
        data[o] = 127.5 + dx[q] * 127.5; data[o + 1] = 127.5 + dy[q] * 127.5; data[o + 2] = heat[q] * 255; data[o + 3] = 255
      }
      return data
    },
  }
}
