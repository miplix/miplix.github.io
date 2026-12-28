// Содержимое шагов записи и текст сообщения для WhatsApp
import { chosen, byId } from './rules.js'
import { pickHtml, title, esc } from './pick.js'
import { SALON } from './config.js'
import { X } from './texts.js'
import { t, lang } from './i18n.js'
import { choice, branch } from './choice.js'
import { cup } from './coffee.js'

const x = (k) => t(X[k])
// Грузинского календаря в части браузеров нет, поэтому дни и месяцы пишем сами
const KA = { d: ['კვი', 'ორშ', 'სამ', 'ოთხ', 'ხუთ', 'პარ', 'შაბ'], m: ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ', 'სექ', 'ოქტ', 'ნოე', 'დეკ'] }
const dayOf = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d }
const loc = () => (lang() === 'ru' ? 'ru-RU' : 'en-GB')
export const day = {
  name: (n) => (n === 0 ? x('today') : n === 1 ? x('tomorrow') : lang() === 'ka' ? KA.d[dayOf(n).getDay()] : dayOf(n).toLocaleDateString(loc(), { weekday: 'short' })),
  num: (n) => (lang() === 'ka' ? `${dayOf(n).getDate()} ${KA.m[dayOf(n).getMonth()]}` : dayOf(n).toLocaleDateString(loc(), { day: 'numeric', month: 'short' }).replace(/\.$/, '')),
}

// Заявка блоками: [заголовок, строки]. Одни и те же данные — в WhatsApp и на последнем экране
const order = (S) => {
  const fear = S.fear.trim(), name = S.name.trim(), line = (k, v) => `${x(k)}: ${v}`
  return [
    [x('mPet'), [line(S.pet[2] === 'cat' ? 'mCat' : 'mDog', t(S.pet[3])), name && line('mName', name), S.w >= 0 && S.pet[2] !== 'cat' && line('weight', x('w')[S.w]),
      S.pick.has('calm') && (fear ? line('mFear', fear) : t(byId('calm').name))]],
    [x('mSvc'), chosen(S).map((s) => title(S, s))],
    [x('mBook'), [line('salon', t(branch().street)), line('mWhen', `${day.num(S.day)}, ${S.time}`), S.pay && line('pay', x('payV')[S.pay === 'pre' ? 0 : 1]), choice.coffee && line('mCup', x('mCoffee'))]],
  ].map(([h, l]) => [h, l.filter(Boolean)])
}
// Заголовки прописными: страница-переходник WhatsApp склеивает строки. В грузинском прописных нет
const big = (h) => (/[ა-ჰ]/.test(h) ? `${h}:` : h.toUpperCase())
export const message = (S) => [t(window.SITE.hello), ...order(S).map(([h, l]) => [big(h), ...l.map((v) => `• ${v}`)].join('\n')), [x('mPrice'), ...(S.pay === 'pre' ? [x('mPre')] : [])].join('\n')].join('\n\n')

const opt = (name, val, on, html, off = '') => `<label class="opt"><input type="radio" name="${name}" value="${val}" ${on ? 'checked' : ''} ${off}><span>${html}</span></label>`

export const STEPS = [
  pickHtml,
  (S) => `<h3>${x('salon')}</h3><div class="opts two">${SALON.branches.map((b) => opt('branch', b.id, b.id === choice.branch, `${t(b.street)}<small>${b.hours.from}–${b.hours.to}</small>`)).join('')}</div>
    <h3>${x('day')}</h3><div class="opts days">${Array.from({ length: 14 }, (_, n) => opt('day', n, n === S.day, `<small>${day.name(n)}</small>${day.num(n)}`)).join('')}</div>
    <h3>${x('time')}</h3><div class="opts times">${SALON.times.map((h) => opt('time', h, h === S.time, h, S.past(h) ? 'disabled' : '')).join('')}</div><p class="note">${x('timeNote')}</p>
    <label class="sip ${choice.coffee ? 'full' : ''}"><input type="checkbox" name="coffee" ${choice.coffee ? 'checked' : ''}>${cup()}<span><b>${x('coffeeH')}</b><small>${x('coffeeP')}</small></span><i></i></label>`,
  (S) => `<h3><label for="petname">${x('name')}</label></h3><input id="petname" class="field" maxlength="40" autocomplete="off" value="${esc(S.name)}">
    ${S.pet[2] === 'cat' ? '' : `<h3>${x('weight')}</h3><div class="opts two">${x('w').map((v, n) => opt('w', n, n === S.w, v)).join('')}</div>`}
    <h3>${x('pay')}</h3><div class="opts two">${opt('pay', 'pre', S.pay === 'pre', x('pre'))}${opt('pay', 'later', S.pay === 'later', x('later'))}</div><p class="note">${x('preNote')}</p>`,
  (S, wa) => `<div class="done"><img src="img/pets/${S.pet[0]}.webp?v=${V}" alt="" width="176" height="176"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="m14 25 7 7 14-15"/></svg></div>
    <p class="lead">${x('okP')}</p><div class="acts"><a class="btn btn-main" href="${wa()}" target="_blank" rel="noopener">${x('again')}</a>${SALON.payUrl && S.pay === 'pre' ? `<a class="btn btn-line" href="${SALON.payUrl}" target="_blank" rel="noopener">${x('payNow')}</a>` : ''}</div><div class="slip">${order(S).map(([h, l]) => `<section><h3>${h}</h3><ul>${l.map((v) => `<li>${esc(v)}</li>`).join('')}</ul></section>`).join('')}</div>`,
]
