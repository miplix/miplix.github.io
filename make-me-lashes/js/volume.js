// Ручка объёма: чёрное веко свисает в светлую секцию, ползунок меняет число ресничек в пучке.
import { lash, fit, wind, loop, lerp, clamp, rnd, still } from './lash.js'
import { t, price, time, onLang } from './i18n.js'

export function initVolume({ levels, theme, basket }) {
  const root = document.querySelector('.volume'), canvas = root.querySelector('canvas')
  const range = root.querySelector('input'), pick = root.querySelector('.vol-pick')
  const out = { name: root.querySelector('.vol-name'), gel: root.querySelector('.vol-gel'), min: root.querySelector('.vol-min') }
  const gust = wind(root)
  let i = +range.value, n = 1, gel = levels[i].gel, born = 0, prev = 0

  const text = () => {
    const l = levels[i]
    out.name.textContent = t(l.name); out.min.textContent = time(l.min)
    out.gel.textContent = price(Math.round(gel), true)
    range.setAttribute('aria-valuetext', `${t(l.name)}, ${price(l.gel, true)}`)
    range.style.setProperty('--k', i / (levels.length - 1))
    pick.setAttribute('aria-pressed', basket.has('vol' + i))
    pick.textContent = basket.has('vol' + i) ? t(['Выбрано', 'Selected', 'არჩეულია']) : t(['Выбрать', 'Select', 'არჩევა'])
  }
  range.addEventListener('input', () => { i = +range.value; gust.v += 0.03; if (still) { gel = levels[i].gel; requestAnimationFrame(draw) } text() })
  pick.addEventListener('click', () => basket.toggle('vol' + i, levels[i], 'vol'))
  basket.on(text); onLang(text)

  function draw(now) {
    const { c, w, h } = fit(canvas), l = levels[i]
    if (!born) born = now
    const grown = still ? 1 : clamp((now - born) / 1200, 0, 1)
    const dt = Math.min(now - (prev || now), 100); prev = now
    n = still ? l.n : lerp(n, l.n, 1 - Math.exp(-dt / 170))
    if (Math.abs(gel - l.gel) > 0.4) { gel = still ? l.gel : lerp(gel, l.gel, 1 - Math.exp(-dt / 110)); out.gel.textContent = price(Math.round(gel), true) }
    else if (gel !== l.gel) { gel = l.gel; out.gel.textContent = price(gel, true) }
    const top = h * 0.06, bulge = Math.min(h * 0.42, w * 0.3), gx = gust.step()
    const Y = (f) => top + bulge * (1 - f * f)
    c.clearRect(0, 0, w, h)
    const K = Math.round(clamp(w / 21, 20, 66)), base = clamp(h * 0.4, 90, 210)
    for (let s = 0; s < K; s++) {
      const f = (s + 0.5) / K * 2 - 1, r = rnd(s + 3), x = (f + 1) / 2 * w
      const g = clamp(grown * 2 - Math.abs(f), 0, 1); if (!g) continue
      const sway = gx * (0.5 + r) + (still ? 0 : Math.sin(now / 1600 + s * 0.4) * 0.014)
      const mid = Math.PI / 2 - f * 0.74 + sway, fan = Math.ceil(n), spread = Math.min(0.5, 0.035 * n + (n > 1.05 ? 0.07 : 0)) * (0.8 + 0.4 * rnd(s + 40)), root = w / K * 0.95 * clamp((n - 1) / 5, 0, 1)
      const len = base * (0.8 + 0.28 * r) * g, wd = lerp(3.6, 1.5, clamp((n - 1) / 8, 0, 1))
      for (let j = 0; j < fan; j++) {
        const part = clamp(n - j, 0, 1), q = fan > 1 ? j / (fan - 1) - 0.5 : 0
        const rx = x - q * root, fy = rx / w * 2 - 1
        lash(c, rx, Y(fy) - 2, mid + (rnd(s * 7 + j) - 0.5) * 0.09 + q * spread * 2, len * part * (0.9 + 0.16 * rnd(s * 13 + j)), wd, f * -0.22, theme.paperInk)
      }
    }
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, Y(-1))
    for (let s = 1; s <= 40; s++) c.lineTo(s / 40 * w, Y(s / 20 - 1))
    c.lineTo(w, 0); c.fillStyle = theme.bg; c.fill()
  }
  loop(canvas, draw)
}
