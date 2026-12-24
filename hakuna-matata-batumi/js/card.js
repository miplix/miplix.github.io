// Карточка породы: услуги → когда → питомец и оплата → WhatsApp. Кнопка «Назад» телефона листает шаги
import { MAIN, EXTRA } from './services.js?v=12'
import { SALON } from './config.js?v=12'
import { X } from './texts.js?v=12'
import { t, lang, onLang } from './i18n.js?v=12'

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const x = (k) => t(X[k])
const BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>'
const ALL = [...MAIN, ...EXTRA]
// Грузинского календаря в части браузеров нет, поэтому дни и месяцы пишем сами
const KA = { d: ['კვი', 'ორშ', 'სამ', 'ოთხ', 'ხუთ', 'პარ', 'შაბ'], m: ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ', 'სექ', 'ოქტ', 'ნოე', 'დეკ'] }
const dayOf = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d }
const loc = () => (lang() === 'ru' ? 'ru-RU' : 'en-GB')
const dayName = (n) => (n === 0 ? x('today') : n === 1 ? x('tomorrow') : lang() === 'ka' ? KA.d[dayOf(n).getDay()] : dayOf(n).toLocaleDateString(loc(), { weekday: 'short' }))
const dayNum = (n) => (lang() === 'ka' ? `${dayOf(n).getDate()} ${KA.m[dayOf(n).getMonth()]}` : dayOf(n).toLocaleDateString(loc(), { day: 'numeric', month: 'short' }).replace(/\.$/, ''))

export function initCard() {
  const box = document.querySelector('#card')
  const S = { pet: null, step: 0, pick: new Set(), branch: SALON.branches[0].id, day: 0, time: '', name: '', w: -1, co: -1, pay: '', more: false }
  const past = (h) => S.day === 0 && +h.slice(0, 2) <= new Date().getHours()
  const message = () => {
    const pet = [t(S.pet[3]), S.name.trim(), S.w >= 0 && x('w')[S.w], S.co >= 0 && x('co')[S.co]].filter(Boolean).join(', ')
    return [t(window.SITE.hello), '', `${x('mPet')}: ${pet}`, `${x('mSvc')}: ${ALL.filter((s) => S.pick.has(s.id)).map((s) => t(s.name)).join(', ')}`,
      `${x('salon')}: ${t(SALON.branches.find((b) => b.id === S.branch).street)}`, `${x('mWhen')}: ${dayNum(S.day)}, ${S.time}`, '', x('mPrice'), ...(S.pay === 'pre' ? [x('mPre')] : [])].join('\n')
  }
  const wa = () => `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(message())}`
  const opt = (name, val, on, html, off = '') => `<label class="opt"><input type="radio" name="${name}" value="${val}" ${on ? 'checked' : ''} ${off}><span>${html}</span></label>`
  const item = (s) => `<li class="item"><label><input type="checkbox" value="${s.id}" ${S.pick.has(s.id) ? 'checked' : ''}><i></i><b>${t(s.name)}</b></label>${s.text ? `<details><summary>${x('inside')}</summary><p>${t(s.text)}</p></details>` : ''}</li>`

  const STEP = [
    () => `<ul class="items">${MAIN.filter((s) => s.for.includes(S.pet[2])).map(item).join('')}</ul>
      <details class="extra" ${S.more ? 'open' : ''}><summary>${x('extra')}</summary><ul class="items">${EXTRA.map(item).join('')}</ul></details>`,
    () => `<h3>${x('salon')}</h3><div class="opts two">${SALON.branches.map((b) => opt('branch', b.id, b.id === S.branch, t(b.street))).join('')}</div>
      <h3>${x('day')}</h3><div class="opts days">${Array.from({ length: 14 }, (_, n) => opt('day', n, n === S.day, `<small>${dayName(n)}</small>${dayNum(n)}`)).join('')}</div>
      <h3>${x('time')}</h3><div class="opts times">${SALON.times.map((h) => opt('time', h, h === S.time, h, past(h) ? 'disabled' : '')).join('')}</div><p class="note">${x('timeNote')}</p>`,
    () => `<h3><label for="petname">${x('name')}</label></h3><input id="petname" maxlength="40" autocomplete="off" value="${esc(S.name)}">
      ${S.pet[2] === 'cat' ? '' : `<h3>${x('weight')}</h3><div class="opts two">${x('w').map((v, n) => opt('w', n, n === S.w, v)).join('')}</div>`}
      <h3>${x('coat')}</h3><div class="opts">${x('co').map((v, n) => opt('co', n, n === S.co, v)).join('')}</div>
      <h3>${x('pay')}</h3><div class="opts two">${opt('pay', 'pre', S.pay === 'pre', x('pre'))}${opt('pay', 'later', S.pay === 'later', x('later'))}</div><p class="note">${x('preNote')}</p>`,
    () => `<p class="lead">${x('okP')}</p><div class="acts"><a class="btn btn-main" href="${wa()}" target="_blank" rel="noopener">${x('again')}</a>${SALON.payUrl && S.pay === 'pre' ? `<a class="btn btn-line" href="${SALON.payUrl}" target="_blank" rel="noopener">${x('payNow')}</a>` : ''}</div>`,
  ]
  const foot = () => {
    const f = box.querySelector('.card-foot'), ok = [S.pick.size > 0, !!S.time, true][S.step]
    f.hidden = S.step > 2
    if (f.hidden) return
    f.innerHTML = `<span>${S.step === 0 ? `${x('chosen')}: ${S.pick.size}` : S.step === 1 && S.time ? `${dayNum(S.day)}, ${S.time}` : ''}</span>` +
      (S.step === 2 ? `<a class="btn btn-main" id="send" href="${wa()}" target="_blank" rel="noopener">${x('send')}</a>` : `<button class="btn btn-main" id="next" ${ok ? '' : 'disabled'}>${x(S.step ? 'next' : 'book')}</button>`)
  }
  const draw = () => {
    if (!S.pet) return
    const title = [t(S.pet[3]), x('when'), x('about'), x('okH')][S.step], sub = S.step === 0 ? x('pick') : t(S.pet[3])
    box.innerHTML = `<div class="card-top"><button class="round" id="prev" aria-label="${x('back')}">${BACK}</button><div><h2 id="ch">${title}</h2><p>${sub}</p></div><img src="img/pets/${S.pet[0]}.webp" alt="" width="176" height="160"></div><div class="card-body" data-step="${S.step}">${STEP[S.step]()}</div><div class="card-foot"></div>`
    foot()
  }
  const go = (n) => { S.step = n; history.pushState({ step: n }, ''); draw() }

  addEventListener('popstate', (e) => {
    const n = e.state?.step
    if (n == null || !S.pet) return box.close()
    S.step = n; draw(); if (!box.open) box.showModal()
  })
  if (history.state?.step != null) history.replaceState(null, '')
  box.addEventListener('cancel', (e) => { e.preventDefault(); history.back() })
  box.addEventListener('click', (e) => {
    if (e.target === box) return history.go(-S.step - 1)
    const b = e.target.closest('button,a'); if (!b) return
    if (b.id === 'prev') S.step === 3 ? history.go(-4) : history.back()
    if (b.id === 'next') go(S.step + 1)
    if (b.id === 'send') setTimeout(() => go(3), 350)
  })
  box.addEventListener('toggle', (e) => { if (e.target.classList?.contains('extra')) S.more = e.target.open }, true)
  box.addEventListener('input', (e) => {
    const { name, value, type, id, checked } = e.target
    if (id === 'petname') S.name = value
    else if (type === 'checkbox') S.pick[checked ? 'add' : 'delete'](value)
    else if (name === 'w' || name === 'co') S[name] = +value
    else if (name === 'day') {
      S.day = +value; if (S.time && past(S.time)) S.time = ''
      box.querySelectorAll('[name=time]').forEach((r) => { r.disabled = past(r.value); r.checked = r.value === S.time })
    } else S[name] = value
    foot()
  })
  onLang(() => { if (box.open) draw() })
  return (pet) => {
    if (S.pet !== pet) S.pick.clear()
    Object.assign(S, { pet, step: 0, more: false }); if (S.time && past(S.time)) S.time = ''
    history.pushState({ step: 0 }, ''); draw(); box.showModal()
  }
}
