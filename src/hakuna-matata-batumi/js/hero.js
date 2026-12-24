// Главный экран: настоящие работы студии перетекают одна в другую. Нажали на фото — следующая, точки — любая, сами — раз в 5 с.
// Нет WebGL или просили без движения — те же фото меняются обычной шторкой.
import { byline, onLang } from './i18n.js'
import { program, texture } from './gl.js'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const PAUSE = 5200, FLOW = 1.5, TAP = 0.85
const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'
const FS = `precision highp float;varying vec2 v;uniform sampler2D u_a,u_b;uniform vec4 u_fa,u_fb;uniform float u_t,u_k,u_asp,u_side;
float w(vec2 p){return sin(p.x*3.1+u_t*.5+sin(p.y*2.3-u_t*.35)*1.4)*.5+sin(p.y*4.3-u_t*.42+sin(p.x*2.7+u_t*.28)*1.7)*.5;}
void main(){vec2 p=vec2(v.x*u_asp,v.y);float n=w(p*1.6),n2=w(p*3.7+4.);
vec2 uv=v;
float m=u_k*1.9-.35-(v.x*.55+v.y*.35)+(n*.16+n2*.06);m=u_k<.0001?-1.:m;
float edge=smoothstep(0.,.012,m),bend=exp(-abs(m)*11.)*step(.0001,u_k)*step(u_k,.999);
uv+=vec2(n,n2)*bend*.035;
vec3 col=mix(texture2D(u_a,uv*u_fa.xy+u_fa.zw).rgb,texture2D(u_b,uv*u_fb.xy+u_fb.zw).rgb,edge);
float bank=u_side>.5?smoothstep(.0,.004,v.x-.085-.05*sin(v.y*5.+u_t*.45)-.022*sin(v.y*11.-u_t*.6))
:smoothstep(.0,.006,.965-v.y-.022*sin(v.x*6.+u_t*.5)-.01*sin(v.x*13.-u_t*.7));
gl_FragColor=vec4(col*bank,bank);}`

export function initHero(site) {
  const looks = site.looks
  const box = document.querySelector('.looks'), shots = [...box.querySelectorAll('.shot')]
  const cap = box.querySelector('.looks-cap'), dots = [...box.querySelectorAll('.looks-dots button')]
  const pic = (i) => shots[i].querySelector('img'), N = shots.length
  let cur = 0, seen = true, glass = null

  const caption = () => {
    cap.textContent = byline(site, looks[cur].by); cap.hidden = !cap.textContent
    dots.forEach((d, i) => d.setAttribute('aria-current', i === cur))
  }
  const ready = (i) => { const m = pic(i); m.loading = 'eager'; return m.complete && m.naturalWidth > 0 }
  const after = (i) => { for (let k = 1; k < N; k++) { const j = (i + k) % N; if (ready(j)) return j } return i } // не загрузилось — пропускаем
  const show = (i) => {
    if (i === cur) return
    shots.forEach((s, k) => { s.classList.remove('first'); s.classList.toggle('under', k === cur); s.classList.toggle('on', k === i) })
    cur = i; caption(); ready((cur + 1) % N)
  }
  // фото не пришло и со второй попытки — убираем его из показа вместе с точкой, показываем следующее
  const gone = (i) => shots[i].classList.contains('gone'), wake = () => { if (typeof glass === 'function') glass() }
  shots.forEach((s, i) => {
    pic(i).addEventListener('gone', () => { s.classList.add('gone'); dots[i].classList.add('gone'); if (i === cur) { const j = after(cur); if (j !== cur) show(j) } rest(); wake() })
    pic(i).addEventListener('load', () => { if (gone(cur)) show(i); wake() })
  })

  if (!still) { try { glass = liquid() } catch (e) { console.warn(e) } }
  if (!glass) {
    let timer = 0
    const run = () => { clearInterval(timer); if (!still && seen && !document.hidden) timer = setInterval(() => show(after(cur)), PAUSE) }
    dots.forEach((d, i) => d.addEventListener('click', () => { ready(i); show(i); run() }))
    onTap(() => { const j = after(cur), n = (cur + 1) % N; j !== cur ? show(j) : pic(n).addEventListener('load', () => show(n), { once: true }); run() })
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; run() }).observe(box)
    document.addEventListener('visibilitychange', run)
  }
  const rest = () => { for (let i = 1; i < N; i++) ready(i) }
  // остальные фото — когда страница уже готова: сначала то, что человек видит
  const calmly = () => setTimeout(rest, 900)
  document.readyState === 'complete' ? calmly() : addEventListener('load', calmly, { once: true })
  function onTap(f) { box.addEventListener('click', (e) => { if (!e.target.closest('.looks-dots')) f() }) }
  onLang(caption)

  function liquid() {
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance' })
    if (!gl) return null
    const { p, u } = program(gl, VS, FS)
    gl.useProgram(p)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const at = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
    const tex = [texture(gl, 1), texture(gl, 2)]
    gl.uniform1i(u.u_a, 1); gl.uniform1i(u.u_b, 2)
    let W = 1, H = 1, next = -1, k = 0, go = false, held = 0, then = 0, time = 0, flow = FLOW, on = false, raf = 0, want = -1 // want — нажали раньше, чем фото загрузилось: сменим, как придёт

    // кадр заполняет окно, как object-fit: cover с той же точкой внимания
    const fit = (i) => {
      const m = pic(i), [x, y] = looks[i].at.split(' ').map((v) => parseFloat(v) / 100), r = (m.naturalWidth / m.naturalHeight) / (W / H)
      const sx = r > 1 ? 1 / r : 1, sy = r > 1 ? 1 : r
      return [sx, sy, (1 - sx) * x, (1 - sy) * y]
    }
    const put = (slot, i) => { gl.activeTexture(gl.TEXTURE1 + slot); gl.bindTexture(gl.TEXTURE_2D, tex[slot]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pic(i)) }
    const aim = (i) => { if (i === next) return; next = i; put(1, i); gl.uniform4fv(u.u_fb, fit(i)) }
    const size = () => {
      const r = box.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.75)
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; gl.viewport(0, 0, cv.width, cv.height)
      gl.uniform1f(u.u_asp, W / H); gl.uniform1f(u.u_side, innerWidth > 860 ? 1 : 0)
      gl.uniform4fv(u.u_fa, fit(cur)); if (next >= 0) gl.uniform4fv(u.u_fb, fit(next))
    }
    const tick = (now) => {
      const dt = Math.min(0.05, (now - then) / 1000 || 0.016); then = now; time += dt
      if (next < 0 || next === cur) { const j = after(cur); if (j !== cur) aim(j) }
      if (want >= 0 && ready(want)) { const i = want; want = -1; jump(i) }
      held += dt * 1000
      if (!go && held > PAUSE && next !== cur && next >= 0) go = true
      if (go && (k += dt / flow) >= 1) settle()
      gl.uniform1f(u.u_t, time); gl.uniform1f(u.u_k, k * k * (3 - 2 * k)); gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!box.classList.contains('liquid')) box.classList.add('liquid') // фото прячем в том же кадре, где волна уже нарисована
      if (on) raf = requestAnimationFrame(tick)
    }
    const settle = () => { show(next); put(0, cur); gl.uniform4fv(u.u_fa, fit(cur)); k = 0; go = false; held = 0; flow = FLOW; next = -1 }
    const jump = (i) => { if (go) settle(); if (i === cur) return; if (!ready(i)) { want = i; return } want = -1; aim(i); k = 0; go = true; flow = TAP } // нажали посреди смены — не ждём её конца
    const check = () => { const v = seen && !document.hidden; if (v === on) return; on = v; cancelAnimationFrame(raf); if (v) { then = performance.now(); raf = requestAnimationFrame(tick) } }
    const begin = () => {
      put(0, cur); size(); box.prepend(cv)
      new ResizeObserver(size).observe(box)
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; check() }).observe(box)
      document.addEventListener('visibilitychange', check); check()
    }
    let began = false
    const start = () => { if (!began && ready(cur)) { began = true; begin() } } // первое фото могло не прийти — начнём с того, что пришло
    dots.forEach((d, i) => d.addEventListener('click', () => jump(i)))
    onTap(() => { if (go) settle(); const j = after(cur); jump(j === cur ? (cur + 1) % N : j) })
    cv.addEventListener('webglcontextlost', () => { on = false; cancelAnimationFrame(raf); cv.remove(); box.classList.remove('liquid') })
    start()
    return start
  }
}
