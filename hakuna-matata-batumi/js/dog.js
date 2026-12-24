// Рисует мордочку питомца по описанию породы (SVG, без картинок). Поля описания:
// f — шерсть: s гладкая, f пушистая, c кудрявая, l длинная; e — уши; c — цвет, ec — цвет ушей, m — цвет морды;
// k — рисунок окраса, kc — его цвет; mz — морда: 0 плоская, 1 обычная, 2 длинная; b — борода; w — ширина головы; bow — бант
const R = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647
const xy = (a, b) => a.toFixed(1) + ' ' + b.toFixed(1)

export function blob(cx, cy, rx, ry, type = 's', amp = 7, rnd = R(7), step = 6) {
  if (type === 's') return `M${xy(cx - rx, cy)}C${xy(cx - rx, cy - ry * .62)} ${xy(cx - rx * .6, cy - ry)} ${xy(cx, cy - ry)}S${xy(cx + rx, cy - ry * .62)} ${xy(cx + rx, cy)}S${xy(cx + rx * .6, cy + ry)} ${xy(cx, cy + ry)}S${xy(cx - rx, cy + ry * .62)} ${xy(cx - rx, cy)}Z`
  const n = Math.max(9, Math.round((rx + ry) / (type === 'c' ? 7.5 : step))), P = []
  for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2 - Math.PI / 2; P.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, t]) }
  let d = 'M' + xy(P[0][0], P[0][1])
  P.forEach((p, i) => {
    const q = P[(i + 1) % n]
    if (type === 'c') { const r = Math.hypot(q[0] - p[0], q[1] - p[1]) * .56; d += `A${xy(r, r)} 0 0 1 ${xy(q[0], q[1])}`; return }
    const t = p[2] + Math.PI / n, k = amp * (.7 + rnd() * .6), sag = type === 'l' ? amp * 1.1 : amp * .45 // пряди тянутся вниз
    const tx = cx + Math.cos(t) * (rx + k), ty = cy + Math.sin(t) * (ry + k) + sag
    d += `Q${xy((p[0] + tx) / 2 + Math.cos(t) * k * .35, (p[1] + ty) / 2 + Math.sin(t) * k * .35)} ${xy(tx, ty)}Q${xy((q[0] + tx) / 2, (q[1] + ty) / 2)} ${xy(q[0], q[1])}`
  })
  return d + 'Z'
}

const both = s => s + `<g transform="translate(200 0) scale(-1 1)">${s}</g>`
const pth = (d, c, x = '') => `<path d="${d}" fill="${c}" ${x}/>`
const PINK = '#F3A79B', DARK = '#23262E'

const EARS = {
  up: (c, i) => pth('M50 84C40 52 40 28 50 18C66 22 84 44 88 62Z', c) + pth('M56 70C50 50 49 38 53 31C63 37 72 50 75 60Z', i),
  bat: (c, i) => pth('M54 82C34 50 36 18 52 12C70 14 84 40 86 62Z', c) + pth('M58 70C46 46 47 28 54 23C64 28 73 46 75 60Z', i),
  tiny: c => pth('M52 72C44 52 50 36 58 34C70 38 78 50 80 60Z', c),
  cat: (c, i) => pth('M46 88C40 58 42 34 50 26C64 32 80 46 88 58Z', c) + pth('M53 72C50 54 50 44 54 39C62 44 70 52 74 59Z', i),
  fold: c => pth('M46 74C46 50 62 42 84 52C78 60 72 66 62 92C50 94 44 86 46 74Z', c),
  drop: c => pth('M60 52C38 50 26 78 28 108C29 128 46 132 52 114C56 98 62 80 70 62Z', c),
  long: (c, i, f) => f === 's' ? pth('M62 50C34 48 22 84 24 126C26 150 50 152 54 126C57 100 62 80 72 62Z', c) : pth(blob(42, 104, 17, 40, 'f', 7, R(5)), c),
  puff: (c, i, f, shag = 0) => pth(shag > .02 ? blob(38, 96 + shag * 6, 19, 28 + shag * 7, 'l', 5 + shag * 6, R(3), 3.6) : blob(38, 92, 20, 27, f === 's' ? 'c' : f, 6, R(3)), c),
}

const MARKS = {
  blaze: c => pth('M100 30C108 52 108 78 122 104C140 128 128 150 100 152C72 150 60 128 78 104C92 78 92 52 100 30Z', c),
  husky: c => pth('M100 78C94 66 74 66 62 82C46 104 44 150 100 168C156 150 154 104 138 82C126 66 106 66 100 78Z', c),
  mask: c => pth('M100 88C124 86 142 104 138 130C134 152 116 160 100 160C84 160 66 152 62 130C58 104 76 86 100 88Z', c),
  tan: c => both(`<ellipse cx="76" cy="80" rx="7" ry="5" fill="${c}"/>`) + pth('M100 108C130 104 142 126 130 146C120 160 80 160 70 146C58 126 70 104 100 108Z', c),
  patch: c => `<ellipse cx="72" cy="90" rx="26" ry="32" transform="rotate(-14 72 90)" fill="${c}"/>`,
  spots: c => [[62, 66, 8], [90, 54, 6], [128, 62, 9], [142, 92, 6], [56, 104, 6], [132, 128, 5], [108, 72, 4], [70, 138, 5], [146, 116, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(''),
  tabby: c => pth('M92 40h5v22h-5zM103 40h5v22h-5z', c, 'opacity=".55"') + both(pth('M46 104l20 4v5l-21-3zM48 120l18-1v5l-17 2z', c, 'opacity=".55"')),
}

let uid = 0
export function face(p, { shag = 0, look = 0, seed = 11 } = {}) {
  const { f = 's', e = 'drop', c = '#E0A060', ec = c, m = c, k, kc = '#FFFDF8', mz = 1, b, bc = m, w = 1, bow, ch = m, cat, t, brow } = p
  const id = 'h' + (++uid), rnd = R(seed), rx = 50 * w, ry = f === 's' ? 50 : 52
  const amp = 6 + shag * 9
  const head = blob(100, 100 + shag * 4, rx, ry, shag > .02 ? 'l' : f, amp, rnd, shag > .02 ? 3.6 : 6)
  const ears = (EARS[e] || EARS.drop)(ec, PINK, f, shag)
  const front = /drop|long|puff|fold/.test(e)
  const my = mz === 2 ? 130 : 124, mr = mz === 0 ? [30, 18] : mz === 2 ? [23, 25] : [25, 19], ny = my - (mz === 0 ? 10 : mz === 2 ? 14 : 12)
  const dark = parseInt(m.slice(1, 3), 16) + parseInt(m.slice(3, 5), 16) + parseInt(m.slice(5, 7), 16) < 260
  const line = dark ? '#8B8F9A' : DARK, eye = p.eye || (parseInt(c.slice(1, 3), 16) < 80 ? '#C98A4B' : '')
  let s = pth(blob(100, f === 's' ? 200 : 210, (f === 's' ? 58 : 66) * Math.min(w, 1.1), f === 's' ? 62 : 58, f, 8, R(9)), ch) + (front ? '' : both(ears))
  s += `<clipPath id="${id}"><path d="${head}"/></clipPath>` + pth(head, c) + `<g clip-path="url(#${id})">${k ? MARKS[k](kc) : ''}</g>`
  if (front) s += both(ears)
  if (f === 'c' && !shag) s += pth(blob(100, 56, 30 * w, 19, 'c'), ec)
  if (b) s += pth(blob(100, 146, 31, 22, 'l', 9, R(4)), bc)
  s += cat ? both(`<ellipse cx="90" cy="121" rx="12" ry="9.500" fill="${m}"/>`) : pth(blob(100, my, mr[0], mr[1], f === 's' || mz === 2 ? 's' : f, 4, R(6)), m)
  s += `<g class="eyes" transform="translate(${look} 0)">` + both(cat ? `<ellipse cx="77" cy="98" rx="9" ry="9.500" fill="${p.eye || '#8CC26B'}"/><ellipse cx="77" cy="98" rx="4" ry="8" fill="${DARK}"/>` : `<circle cx="76" cy="98" r="7.500" fill="${eye || DARK}"/>${eye ? `<circle cx="76" cy="98" r="4.800" fill="${DARK}"/>` : ''}`)
  s += '<circle cx="79" cy="95" r="2.400" fill="#fff"/><circle cx="127" cy="95" r="2.400" fill="#fff"/></g>'
  if (brow) s += both(pth(blob(76, 84, 14, 7, 'l', 6, R(8)), bc))
  if (t && !cat) s += `<path d="M92 ${ny + 18}h16v10a8 8 0 0 1-16 0z" fill="#F0807A"/>`
  s += cat ? pth('M94 113h12l-6 7z', '#E58E86') : pth(`M89 ${ny - 5}Q100 ${ny - 10} 111 ${ny - 5}Q111 ${ny + 5} 100 ${ny + 8}Q89 ${ny + 5} 89 ${ny - 5}Z`, p.n || DARK)
  const y = cat ? 120 : ny + 8
  s += `<path d="M100 ${y}v5M100 ${y + 5}q-6 7-13 2M100 ${y + 5}q6 7 13 2" fill="none" stroke="${line}" stroke-width="2.600" stroke-linecap="round"/>`
  if (cat) s += both(`<path d="M80 122l-28-5M80 127l-27 4" stroke="${DARK}" opacity=".35" stroke-width="1.600" stroke-linecap="round"/>`)
  if (shag > .02) for (let i = 0; i < 13; i++) { // чёлка падает на глаза, пока не подстригли
    const x = 58 + i * 7, y0 = 102 - 52 * Math.sqrt(1 - ((x - 100) / 50) ** 2), L = shag * (44 + rnd() * 26), lean = (i - 6) * 1.7 * shag + (rnd() - .5) * 5, h = 5.6
    s += pth(`M${xy(x - h, y0 + 6)}C${xy(x - h + lean * .3, y0 + L * .5)} ${xy(x - h * .7 + lean, y0 + L * .8)} ${xy(x + lean, y0 + L + 6)}C${xy(x + h + lean, y0 + L * .8)} ${xy(x + h + lean * .3, y0 + L * .5)} ${xy(x + h, y0 + 6)}Q${xy(x, y0 - 7)} ${xy(x - h, y0 + 6)}Z`, i % 2 ? c : ec)
  }
  if (bow) s += `<g transform="translate(100 47)">${pth('M0 0C-8-12-22-12-22 0S-8 12 0 0C8-12 22-12 22 0S8 12 0 0Z', bow)}<circle r="5" fill="#fff" opacity=".85"/></g>`
  return `<svg viewBox="8 2 184 176" aria-hidden="true">${s}</svg>`
}
