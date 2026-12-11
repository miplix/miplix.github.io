// Живой луг: тысячи травинок складываются в слово, расступаются и красятся под указателем.
import { createTrail } from './trail.js?v=343d1d69'
import { program, texture } from './gl.js?v=343d1d69'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const HOLD = 3400, GROW = 1.5 // слово стоит, потом перерастает в следующее
const TINT = [[1, 0.8, 0.36], [0.45, 0.76, 1], [0.42, 0.9, 0.68], [1, 0.6, 0.44]]

const VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 a_v;      // x: -1..1 поперёк, y: 0..1 вверх
layout(location=1) in vec4 a_i;      // место на лугу и два случайных числа
uniform sampler2D u_trail, u_a, u_b;
uniform vec2 u_res; uniform float u_t, u_k, u_h, u_w; uniform vec3 u_ca, u_cb, u_hot;
out vec3 v_c;
void main(){
  vec2 p=a_i.xy; vec4 tr=texture(u_trail,p); vec2 bend=tr.xy*2.-1.; float heat=tr.z;
  bend*=step(.012,abs(bend));
  float k=smoothstep(0.,1.,u_k*1.7-p.x*.5-a_i.z*.2);
  float wa=texture(u_a,p).r, wb=texture(u_b,p).r, w=mix(wa,wb,k);
  float edge=smoothstep(.1,.3,p.y)*(1.-smoothstep(.8,.99,p.y));
  float wind=sin(p.x*9.+u_t*1.1+p.y*5.)*.16+sin(p.x*23.-u_t*1.7+a_i.w*6.)*.07;
  float press=min(1.,length(bend));
  float wave=sin(k*3.1416);
  float h=u_h*(.5+.5*a_i.z)*mix(.5,1.,w)*edge*(1.-press*.4)*(1.+wave*.5*max(wa,wb));
  vec2 lean=vec2(bend.x*1.3+wind+(a_i.w-.5)*.5, bend.y*.75);
  float s=a_v.y;
  vec2 q=p*u_res+vec2(lean.x*h*s*s, -h*s*(1.-.35*press)+lean.y*h*s*s);
  q.x+=a_v.x*u_w*(1.-s*.85)*mix(.8,1.25,w);
  gl_Position=vec4(q.x/u_res.x*2.-1.,1.-q.y/u_res.y*2.,0.,1.);
  vec3 word=mix(u_ca,u_cb,k), low=mix(vec3(.13,.185,.36),vec3(.22,.31,.56),a_i.w);
  vec3 tip=mix(low,word*(.86+.24*a_i.w),w);
  tip=mix(tip,mix(u_hot,vec3(1.),a_i.z*.2),smoothstep(.03,.6,heat)*mix(1.,.8,w));
  v_c=mix(vec3(.059,.082,.157),tip,mix(.2+.8*s,.5+.6*s,w)*edge+tip*press*.25*(1.-s)*edge);
}`
const FS = `#version 300 es
precision mediump float; in vec3 v_c; out vec4 o; void main(){o=vec4(v_c,1.);}`

export function initField(box, wordsOf) {
  const cv = box.querySelector('canvas'), gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' })
  if (!gl) return null
  const { p, u } = program(gl, VS, FS), trail = createTrail({ radius: 0.085, cool: 0.55, spring: 46, damp: 5 })
  gl.useProgram(p)
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao)
  const shape = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, shape)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 0, 1, 0, -1, 0.35, 1, 0.35, -1, 0.7, 1, 0.7, 0, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const blades = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, blades)
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1)
  const tex = [texture(gl, 0, trail.data, trail.cols, trail.rows), texture(gl, 1), texture(gl, 2)]
  gl.uniform1i(u.u_trail, 0); gl.uniform1i(u.u_a, 1); gl.uniform1i(u.u_b, 2)
  gl.clearColor(0.059, 0.082, 0.157, 1)

  let count = 0, W = 1, H = 1, cur = 0, since = 0, k = 0, on = false, then = 0, raf = 0, time = 0
  const hot = [...TINT[2]] // цвет следа перетекает сам по себе, без скачка при смене слова
  const pen = document.createElement('canvas'), c = pen.getContext('2d', { willReadFrequently: true })

  function mask(slot, i) {
    const words = wordsOf(), word = words[i % words.length]
    pen.width = 768; pen.height = Math.round(768 * H / W)
    c.fillStyle = '#000'; c.fillRect(0, 0, pen.width, pen.height)
    const font = getComputedStyle(box).fontFamily
    c.font = `800 100px ${font}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'
    const m = c.measureText(word), w = m.width, tall = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent
    const size = Math.min(pen.width * (W < 700 ? 0.94 : 0.86) / w, pen.height * 0.44 / tall) * 100
    c.font = `800 ${size}px ${font}`; c.fillStyle = '#fff'
    c.fillText(word, pen.width / 2, pen.height * (W < 700 ? 0.5 : 0.585) + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) * size / 200)
    gl.activeTexture(gl.TEXTURE1 + slot); gl.bindTexture(gl.TEXTURE_2D, tex[1 + slot])
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pen)
  }
  const words2 = () => { mask(0, cur); mask(1, cur + 1) }

  function size() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2)
    if (!r.width) return
    W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr
    gl.viewport(0, 0, cv.width, cv.height)
    const gap = W < 700 ? 3.7 : Math.max(6, Math.sqrt(W * H / 30000)), nx = Math.ceil(W / gap), ny = Math.ceil(H * 0.94 / gap)
    const a = new Float32Array(nx * ny * 4); let o = 0
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      a[o++] = (i + 0.5 + (Math.random() - 0.5) * 1.3) / nx; a[o++] = (j + 1.2 + (Math.random() - 0.5) * 0.7) / ny; a[o++] = Math.random(); a[o++] = Math.random()
    }
    count = nx * ny
    gl.bindBuffer(gl.ARRAY_BUFFER, blades); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW)
    gl.uniform2f(u.u_res, W, H); gl.uniform1f(u.u_h, W < 700 ? 13 : gap * 4.6); gl.uniform1f(u.u_w, W < 700 ? 1.05 : gap * 0.3)
    words2(); if (still || !on) draw()
  }
  function draw() {
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[0])
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, trail.cols, trail.rows, gl.RGBA, gl.UNSIGNED_BYTE, trail.data)
    gl.uniform1f(u.u_t, time); gl.uniform1f(u.u_k, k)
    gl.uniform3fv(u.u_ca, TINT[cur % 4]); gl.uniform3fv(u.u_cb, TINT[(cur + 1) % 4]); gl.uniform3fv(u.u_hot, hot)
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 7, count)
  }
  function tick(now) {
    const dt = Math.min(0.05, (now - then) / 1000 || 0.016); then = now; time += dt; since += dt * 1000
    if (since > HOLD) { k += dt / GROW; if (k >= 1) { cur++; k = 0; since = 0; words2() } }
    const aim = TINT[(cur + (k > 0 ? 3 : 2)) % 4], ease = 1 - Math.exp(-dt * 1.1)
    for (let i = 0; i < 3; i++) hot[i] += (aim[i] - hot[i]) * ease
    trail.step(dt, W / H); draw()
    if (on) raf = requestAnimationFrame(tick)
  }
  const run = (v) => { if (still || v === on) return; on = v; cancelAnimationFrame(raf); if (v) { then = performance.now(); raf = requestAnimationFrame(tick) } }

  box.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); trail.move((e.clientX - r.left) / W, (e.clientY - r.top) / H, W / H) })
  box.addEventListener('click', (e) => { if (!e.target.closest('a,button')) since = HOLD + 1 }) // тап: следующее слово сразу
  let seen = true
  const check = () => run(seen && !document.hidden)
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; check() }).observe(cv)
  document.addEventListener('visibilitychange', check)
  let wait = 0; new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(size, 60) }).observe(cv)
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); run(false); box.classList.remove('live') })
  const fonts = () => document.fonts.load(`800 100px ${getComputedStyle(box).fontFamily}`, wordsOf().join('')).then(() => { words2(); if (still) draw() }).catch(() => {})
  size(); fonts()
  box.classList.add('live')
  return { relang() { words2(); fonts() } }
}
