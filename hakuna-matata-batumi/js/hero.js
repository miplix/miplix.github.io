// Лохматый пёс в шапке: водите по шерсти — он становится аккуратным. Не трогают — показывает сам
import { face } from './dog.js'
import { DOGS } from './breeds.js'
import { t } from './i18n.js'

export function hero(box, cap) {
  const dog = DOGS[0][4], calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const art = box.querySelector('.dog'), fly = box.querySelector('.tufts')
  let shag = calm ? 0 : 1, goal = shag, look = 0, touched = false, drawn = -1, seen = true, idle = 0
  const draw = () => { const q = Math.round(shag * 24) / 24; if (q !== drawn) { drawn = q; art.innerHTML = face(dog, { shag: q }) } const e = art.querySelector('.eyes'); if (e) e.setAttribute('transform', `translate(${look.toFixed(1)} 0)`) }
  const say = () => { cap.textContent = shag < .06 ? t('done') : t('rub') }
  const tuft = (x, y) => {
    if (fly.childElementCount > 26) return
    const i = document.createElement('i'), a = (Math.random() - .5) * 160
    i.style.cssText = `left:${x}px;top:${y}px`; fly.append(i)
    i.animate([{ transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 }, { transform: `translate(${a}px,${-30 - Math.random() * 40}px) rotate(${a}deg)`, opacity: 1, offset: .35 }, { transform: `translate(${a * 1.500}px,${170 + Math.random() * 90}px) rotate(${a * 3}deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.3,.6,.5,1)' }).onfinish = () => i.remove()
  }
  const cut = (x, y, k) => { if (goal <= 0) return; goal = Math.max(0, goal - k); tuft(x, y) }
  let last = 0
  box.addEventListener('pointermove', e => {
    const r = box.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
    look = (x / r.width - .5) * 8; touched = true
    if (e.timeStamp - last > 45) { last = e.timeStamp; cut(x, y, .055) }
  })
  box.addEventListener('pointerdown', e => { const r = box.getBoundingClientRect(); touched = true; for (let i = 0; i < 4; i++) cut(e.clientX - r.left, e.clientY - r.top, .05) })
  new IntersectionObserver(e => { seen = e[0].isIntersecting }).observe(box)
  if (!calm) setInterval(() => { // без касаний: стрижётся сам, постоит нарядным и снова обрастает
    if (!seen || document.hidden) return
    idle++
    if (!touched && idle > 5 && goal > 0) cut(box.clientWidth * (.25 + Math.random() * .5), box.clientHeight * (.2 + Math.random() * .4), .09)
    if (goal <= 0 && idle % 40 === 0) { goal = 1; touched = false; idle = 0 }
  }, 220)
  const loop = () => { if (seen && !document.hidden) { shag += (goal - shag) * .12; if (Math.abs(goal - shag) < .01) shag = goal; draw(); say() } if (!calm) requestAnimationFrame(loop) }
  draw(); say(); loop()
  return say
}
