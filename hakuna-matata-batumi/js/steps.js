// Содержимое шагов записи и текст сообщения для WhatsApp
import { MAIN, EXTRA } from './services.js?v=15'
import { SALON } from './config.js?v=15'
import { X } from './texts.js?v=15'
import { t, lang } from './i18n.js?v=15'
import { choice, branch } from './choice.js?v=15'
import { cup } from './coffee.js?v=15'

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const x = (k) => t(X[k])
const ALL = [...MAIN, ...EXTRA]
// Грузинского календаря в части браузеров нет, поэтому дни и месяцы пишем сами
const KA = { d: ['კვი', 'ორშ', 'სამ', 'ოთხ', 'ხუთ', 'პარ', 'შაბ'], m: ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ', 'სექ', 'ოქტ', 'ნოე', 'დეკ'] }
const dayOf = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d }
const loc = () => (lang() === 'ru' ? 'ru-RU' : 'en-GB')
export const day = {
  name: (n) => (n === 0 ? x('today') : n === 1 ? x('tomorrow') : lang() === 'ka' ? KA.d[dayOf(n).getDay()] : dayOf(n).toLocaleDateString(loc(), { weekday: 'short' })),
  num: (n) => (lang() === 'ka' ? `${dayOf(n).getDate()} ${KA.m[dayOf(n).getMonth()]}` : dayOf(n).toLocaleDateString(loc(), { day: 'numeric', month: 'short' }).replace(/\.$/, '')),
}

export function message(S) {
  const pet = [t(S.pet[3]), S.name.trim(), S.w >= 0 && x('w')[S.w], S.co >= 0 && x('co')[S.co]].filter(Boolean).join(', ')
  return [t(window.SITE.hello), '', `${x('mPet')}: ${pet}`, `${x('mSvc')}: ${ALL.filter((s) => S.pick.has(s.id)).map((s) => t(s.name)).join(', ')}`,
    `${x('salon')}: ${t(branch().street)}`, `${x('mWhen')}: ${day.num(S.day)}, ${S.time}`, ...(choice.coffee ? [x('mCoffee')] : []), '', x('mPrice'), ...(S.pay === 'pre' ? [x('mPre')] : [])].join('\n')
}

const opt = (name, val, on, html, off = '') => `<label class="opt"><input type="radio" name="${name}" value="${val}" ${on ? 'checked' : ''} ${off}><span>${html}</span></label>`
const item = (S) => (s) => `<li class="item"><label><input type="checkbox" value="${s.id}" ${S.pick.has(s.id) ? 'checked' : ''}><i></i><b>${t(s.name)}</b></label>${s.text ? `<details><summary>${x('inside')}</summary><p>${t(s.text)}</p></details>` : ''}</li>`

export const STEPS = [
  (S) => `<ul class="items">${MAIN.filter((s) => s.for.includes(S.pet[2])).map(item(S)).join('')}</ul>
    <details class="extra" ${S.more ? 'open' : ''}><summary>${x('extra')}</summary><ul class="items">${EXTRA.map(item(S)).join('')}</ul></details>`,
  (S) => `<h3>${x('salon')}</h3><div class="opts two">${SALON.branches.map((b) => opt('branch', b.id, b.id === choice.branch, `${t(b.street)}<small>${b.hours.from}–${b.hours.to}</small>`)).join('')}</div>
    <h3>${x('day')}</h3><div class="opts days">${Array.from({ length: 14 }, (_, n) => opt('day', n, n === S.day, `<small>${day.name(n)}</small>${day.num(n)}`)).join('')}</div>
    <h3>${x('time')}</h3><div class="opts times">${SALON.times.map((h) => opt('time', h, h === S.time, h, S.past(h) ? 'disabled' : '')).join('')}</div><p class="note">${x('timeNote')}</p>
    <label class="sip ${choice.coffee ? 'full' : ''}"><input type="checkbox" name="coffee" ${choice.coffee ? 'checked' : ''}>${cup()}<span><b>${x('coffeeH')}</b><small>${x('coffeeP')}</small></span><i></i></label>`,
  (S) => `<h3><label for="petname">${x('name')}</label></h3><input id="petname" maxlength="40" autocomplete="off" value="${esc(S.name)}">
    ${S.pet[2] === 'cat' ? '' : `<h3>${x('weight')}</h3><div class="opts two">${x('w').map((v, n) => opt('w', n, n === S.w, v)).join('')}</div>`}
    <h3>${x('coat')}</h3><div class="opts">${x('co').map((v, n) => opt('co', n, n === S.co, v)).join('')}</div>
    <h3>${x('pay')}</h3><div class="opts two">${opt('pay', 'pre', S.pay === 'pre', x('pre'))}${opt('pay', 'later', S.pay === 'later', x('later'))}</div><p class="note">${x('preNote')}</p>`,
  (S, wa) => `<div class="done"><img src="img/pets/${S.pet[0]}.webp?v=15" alt="" width="176" height="160"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="m14 25 7 7 14-15"/></svg></div>
    <p class="lead">${x('okP')}</p><div class="acts"><a class="btn btn-main" href="${wa()}" target="_blank" rel="noopener">${x('again')}</a>${SALON.payUrl && S.pay === 'pre' ? `<a class="btn btn-line" href="${SALON.payUrl}" target="_blank" rel="noopener">${x('payNow')}</a>` : ''}</div>`,
]
