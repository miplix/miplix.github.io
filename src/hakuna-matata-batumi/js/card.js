// Окно записи: услуги → когда и кофе → питомец и оплата → WhatsApp. Кнопка «Назад» телефона листает шаги
import { SALON } from './config.js'
import { X } from './texts.js'
import { t, onLang } from './i18n.js'
import { choice, choose } from './choice.js'
import { STEPS, message, day } from './steps.js'
import { syncPick, pickClick, pickInput } from './pick.js'
import { chosen } from './rules.js'
import { small } from './rows.js'

const x = (k) => t(X[k])
const BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>'
const calm = matchMedia('(prefers-reduced-motion:reduce)')
const EASE = 'cubic-bezier(.2,.8,.2,1)'
const move = (el, frames, o) => { if (el && !calm.matches) el.animate(frames, { easing: EASE, fill: 'backwards', ...o }) }

export function initCard() {
  const box = document.querySelector('#card'), $ = (s) => box.querySelector(s)
  const S = { pet: null, step: 0, pick: new Set(), base: '', day: 0, time: '', name: '', w: -1, fear: '', pay: '', more: false }
  let leaving = false, downOn = null
  S.past = (h) => S.day === 0 && +h.slice(0, 2) <= new Date().getHours()
  const wa = () => `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(message(S))}`

  const shell = () => {
    box.innerHTML = `<div class="card-top"><button class="round" id="prev">${BACK}</button><div class="card-name"><h2 id="ch" tabindex="-1" autofocus></h2><p></p></div><img src="${small(S.pet[0])}" alt="" width="216" height="216"><ol class="track"><li></li><li></li><li></li></ol></div><div class="card-body"></div><div class="card-foot"><span></span><a class="btn" id="send" target="_blank" rel="noopener"></a><button class="btn" id="next"></button></div>`
  }
  const foot = () => {
    const f = $('.card-foot'), sum = f.firstChild, next = $('#next'), send = $('#send')
    f.hidden = S.step > 2; next.hidden = S.step === 2; send.hidden = S.step !== 2
    next.disabled = ![chosen(S).length > 0, !!S.time, true, true][S.step]
    next.textContent = x(S.step ? 'next' : 'book'); send.textContent = x('send'); send.href = wa()
    const text = S.step === 0 ? `${x('chosen')}: ${chosen(S).length}` : S.step === 1 && S.time ? `${day.num(S.day)}, ${S.time}` : ''
    if (sum.textContent !== text) { sum.textContent = text; move(sum, [{ transform: 'translateY(40%)', opacity: 0 }, {}], { duration: 260 }) }
  }
  // dir: 1 — вперёд, -1 — назад, 0 — просто перерисовать
  const paint = (dir) => {
    $('h2').textContent = [t(S.pet[3]), x('when'), x('about'), x('okH')][S.step]
    $('.card-name p').textContent = S.step ? t(S.pet[3]) : x('pick')
    $('#prev').setAttribute('aria-label', x('back'))
    box.querySelectorAll('.track li').forEach((e, i) => e.classList.toggle('on', i <= S.step))
    const body = $('.card-body'); body.innerHTML = `<div class="page">${STEPS[S.step](S, wa)}</div>`; body.scrollTop = 0; box.scrollTop = 0
    if (!S.step) syncPick(box, S)
    foot()
    if (!dir) return
    move($('.card-name'), [{ transform: `translateX(${dir * 24}px)`, opacity: 0 }, {}], { duration: 420 })
    const rows = body.querySelectorAll('.page > *, .page > .items:first-child > li')
    rows.forEach((e, i) => move(e, [{ transform: `translate(${S.step ? dir * 36 : 0}px,${S.step ? 0 : 26}px)`, opacity: 0 }, {}], { duration: 480, delay: 90 + Math.min(i, 9) * 45 }))
  }
  // показать, внутри какой услуги уже есть то, на что нажали
  const nudge = (e) => {
    e.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' })
    move(e.querySelector('.line'), [{ transform: 'none' }, { transform: 'translateX(9px)' }, { transform: 'translateX(-6px)' }, { transform: 'none' }], { duration: 460, delay: 120, easing: 'ease-out' })
  }
  const go = (n) => { S.step = n; history.pushState({ step: n }, ''); paint(1) }
  // шаг назад — один за раз: двойное нажатие не должно увести со страницы
  const leave = (n) => { if (leaving) return; leaving = true; history.go(n); setTimeout(() => { leaving = false }, 600) }

  addEventListener('popstate', (e) => {
    leaving = false
    const n = e.state?.step
    if (n == null || !S.pet) { if (box.open) box.close(); return }
    const dir = n < S.step ? -1 : 1
    S.step = n; if (!box.open) { shell(); box.showModal() }
    paint(dir)
  })
  if (history.state?.step != null) history.replaceState(null, '')
  box.addEventListener('cancel', (e) => { e.preventDefault(); leave(-S.step - 1) })
  box.addEventListener('scroll', () => { box.scrollTop = 0; box.scrollLeft = 0 })
  box.addEventListener('pointerdown', (e) => { downOn = e.target })
  box.addEventListener('click', (e) => {
    // закрываем только нажатием мимо окна, а не отпусканием пальца на пустом месте внутри него
    if (e.target === box && downOn === box) {
      const r = box.getBoundingClientRect(), out = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      return out && leave(-S.step - 1)
    }
    if (!S.step && pickClick(e, box, S, nudge)) return foot()
    const b = e.target.closest('button,a'); if (!b) return
    if (b.id === 'prev') leave(S.step === 3 ? -4 : -1)
    if (b.id === 'next') go(S.step + 1)
    if (b.id === 'send') setTimeout(() => S.step === 2 && go(3), 350)
  })
  box.addEventListener('toggle', (e) => { if (e.target.classList?.contains('extra')) S.more = e.target.open }, true)
  box.addEventListener('input', (e) => {
    const { name, value, id, checked } = e.target
    if (!S.step && pickInput(e.target, S)) {
      syncPick(box, S)
      if (value === 'calm' && checked) setTimeout(() => { // поле раскрылось — показать его, а с мышью сразу и печатать
        const f = $('#fear'); if (!f || !S.pick.has('calm')) return
        f.closest('.item').scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' })
        if (matchMedia('(hover:hover)').matches) f.focus({ preventScroll: true })
      }, 430)
    }
    else if (id === 'petname') S.name = value
    else if (id === 'fear') S.fear = value
    else if (name === 'coffee') { choose({ coffee: checked }); $('.sip').classList.toggle('full', checked) }
    else if (name === 'branch') choose({ branch: value })
    else if (name === 'w') S.w = +value
    else if (name === 'day') {
      S.day = +value; if (S.time && S.past(S.time)) S.time = ''
      box.querySelectorAll('[name=time]').forEach((r) => { r.disabled = S.past(r.value); r.checked = r.value === S.time })
    } else S[name] = value
    foot()
  })
  onLang(() => { if (box.open) paint(0) })

  return (pet, from) => {
    if (box.open) return
    if (S.pet !== pet) { S.pick.clear(); S.base = S.fear = '' }
    Object.assign(S, { pet, step: 0, more: false }); if (S.time && S.past(S.time)) S.time = ''
    const a = from.getBoundingClientRect(), big = new Image()
    history.pushState({ step: 0 }, ''); shell(); box.showModal(); paint(1)
    // питомец перелетает из списка в шапку окна
    const img = $('.card-top img'), b = img.getBoundingClientRect(), k = a.width / b.width
    move(img, [{ transformOrigin: '0 0', transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${k})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 620 })
    big.src = `img/pets/${pet[0]}.webp?v=${V}`; big.decode().then(() => { if (S.pet === pet) $('.card-top img').src = big.src }).catch(() => {})
  }
}
