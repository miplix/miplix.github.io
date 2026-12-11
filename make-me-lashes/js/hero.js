// Главный экран: настоящие работы студии под живой каплей-лупой. Капля идёт за указателем и увеличивает ресницы, без мыши гуляет сама.
// Нет WebGL или просили без движения — те же фото меняются обычной шторкой.
import { t, onLang } from './i18n.js?v=feaf45d2'
import { program, texture } from './gl.js?v=feaf45d2'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const PAUSE = 5200, FLOW = 1.5
const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'
const FS = `precision highp float;varying vec2 v;uniform sampler2D u_a,u_b;uniform vec4 u_fa,u_fb,u_lens;uniform vec2 u_v;uniform float u_t,u_k,u_asp,u_side;
float w(vec2 p){return sin(p.x*3.1+u_t*.5+sin(p.y*2.3-u_t*.35)*1.4)*.5+sin(p.y*4.3-u_t*.42+sin(p.x*2.7+u_t*.28)*1.7)*.5;}
void main(){vec2 p=vec2(v.x*u_asp,v.y);float n=w(p*1.6),n2=w(p*3.7+4.);
vec2 c=u_lens.xy,q=(v-c)*vec2(u_asp,1.);
// капля вытягивается по ходу и чуть дышит
float sp=length(u_v);vec2 dir=sp>.001?u_v/sp:vec2(1.,0.);sp=min(sp,.45);
vec2 e=vec2(dot(q,dir)/(1.+sp),dot(q,vec2(-dir.y,dir.x))*(1.+sp*.6));
float ang=atan(e.y,e.x),r=u_lens.z*(1.+.035*sin(ang*3.+u_t*1.3)+.025*sin(ang*2.-u_t*1.9)),d=length(e)/max(r,.0001);
float in1=1.-smoothstep(1.-.006/max(r,.01),1.,d);
float mag=mix(1.,mix(.52,1.,pow(min(d,1.),5.)),in1);
vec2 uv=c+(v-c)*mag;
float m=u_k*1.9-.35-(v.x*.55+v.y*.35)+(n*.16+n2*.06);m=u_k<.0001?-1.:m;
float edge=smoothstep(0.,.012,m),bend=exp(-abs(m)*11.)*step(.0001,u_k)*step(u_k,.999);
uv+=vec2(n,n2)*bend*.035;
vec3 col=mix(texture2D(u_a,uv*u_fa.xy+u_fa.zw).rgb,texture2D(u_b,uv*u_fb.xy+u_fb.zw).rgb,edge);
// край стекла: тонкая тень и светлый штрих сверху слева
float rim=smoothstep(.86,1.,d)*in1;col*=1.-rim*.3;
col+=rim*rim*max(0.,dot(normalize(q+.0001),vec2(-.55,-.83)))*.5;
float pull=u_lens.w*.07;
float bank=u_side>.5?smoothstep(.0,.004,v.x-.085-.05*sin(v.y*5.+u_t*.45)-.022*sin(v.y*11.-u_t*.6)+pull*exp(-pow((v.y-c.y)*4.,2.))*(1.-smoothstep(.1,.75,c.x)))
:smoothstep(.0,.006,.965-v.y-.022*sin(v.x*6.+u_t*.5)-.01*sin(v.x*13.-u_t*.7));
gl_FragColor=vec4(col*bank,bank);}`

export function initHero({ looks, masters }) {
  const box = document.querySelector('.looks'), shots = [...box.querySelectorAll('.shot')]
  const cap = box.querySelector('.looks-cap'), dots = [...box.querySelectorAll('.looks-dots button')]
  const pic = (i) => shots[i].querySelector('img'), N = shots.length
  let cur = 0, seen = true, glass = null

  const caption = () => {
    cap.textContent = t(['Мастер', 'Artist', 'ოსტატი']) + ': ' + t(masters[looks[cur].by])
    dots.forEach((d, i) => d.setAttribute('aria-current', i === cur))
  }
  const ready = (i) => { const m = pic(i); m.loading = 'eager'; return m.complete && m.naturalWidth > 0 }
  const after = (i) => { for (let k = 1; k < N; k++) { const j = (i + k) % N; if (ready(j)) return j } return i } // не загрузилось — пропускаем
  const show = (i) => {
    if (i === cur) return
    shots.forEach((s, k) => { s.classList.toggle('under', k === cur); s.classList.toggle('on', k === i) })
    cur = i; caption(); ready((cur + 1) % N)
  }

  if (!still) { try { glass = liquid() } catch (e) { console.warn(e) } }
  if (!glass) {
    let timer = 0
    const run = () => { clearInterval(timer); if (!still && seen && !document.hidden) timer = setInterval(() => show(after(cur)), PAUSE) }
    dots.forEach((d, i) => d.addEventListener('click', () => { ready(i); show(i); run() }))
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; run() }).observe(box)
    document.addEventListener('visibilitychange', run)
  }
  addEventListener('load', () => { for (let i = 1; i < N; i++) ready(i) })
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
    const lens = { x: 0.6, y: 0.5, vx: 0, vy: 0, r: 0, tx: 0.6, ty: 0.5, last: -1e9 }
    let W = 1, H = 1, next = -1, k = 0, go = false, held = 0, then = 0, time = 0, on = false, raf = 0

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
      held += dt * 1000
      if (!go && held > PAUSE && next !== cur && next >= 0) go = true
      if (go) {
        k += dt / FLOW
        if (k >= 1) { show(next); put(0, cur); gl.uniform4fv(u.u_fa, fit(cur)); k = 0; go = false; held = 0; next = -1; const j = after(cur); if (j !== cur) aim(j) }
      }
      // капля на пружине: за указателем, а в тишине — медленно вдоль ресниц
      if (now - lens.last > 2200) {
        const [x1, y1, x2, y2] = looks[cur].spot, f = fit(cur), s = 0.5 + 0.5 * Math.sin(time * 0.55)
        lens.tx = (x1 + (x2 - x1) * s - f[2]) / f[0]; lens.ty = (y1 + (y2 - y1) * s + 0.015 * Math.sin(time * 1.1) - f[3]) / f[1]
      }
      lens.vx += ((lens.tx - lens.x) * 46 - lens.vx * 9.5) * dt; lens.vy += ((lens.ty - lens.y) * 46 - lens.vy * 9.5) * dt
      lens.x += lens.vx * dt; lens.y += lens.vy * dt
      const full = Math.min(0.2, 0.2 * W / H)
      lens.r += ((go ? 0 : full) - lens.r) * Math.min(1, dt * 4) // во время смены работы капля прячется
      gl.uniform4f(u.u_lens, lens.x, lens.y, lens.r, lens.r / full); gl.uniform2f(u.u_v, lens.vx * W / H * 0.22, lens.vy * 0.22)
      gl.uniform1f(u.u_t, time); gl.uniform1f(u.u_k, k * k * (3 - 2 * k)); gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (on) raf = requestAnimationFrame(tick)
    }
    const check = () => { const v = seen && !document.hidden; if (v === on) return; on = v; cancelAnimationFrame(raf); if (v) { then = performance.now(); raf = requestAnimationFrame(tick) } }
    const begin = () => {
      put(0, cur); size(); box.prepend(cv); box.classList.add('liquid')
      new ResizeObserver(size).observe(box)
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; check() }).observe(box)
      document.addEventListener('visibilitychange', check); check()
    }
    ready(0) ? begin() : pic(0).addEventListener('load', begin, { once: true })
    dots.forEach((d, i) => d.addEventListener('click', () => { if (i === cur || !ready(i)) return; aim(i); k = 0; go = true }))
    const follow = (e) => { const r = box.getBoundingClientRect(); lens.tx = (e.clientX - r.left) / W; lens.ty = (e.clientY - r.top) / H; lens.last = performance.now() }
    box.addEventListener('pointermove', follow); box.addEventListener('pointerdown', follow)
    cv.addEventListener('webglcontextlost', () => { on = false; cancelAnimationFrame(raf); cv.remove(); box.classList.remove('liquid') })
    return true
  }
}
