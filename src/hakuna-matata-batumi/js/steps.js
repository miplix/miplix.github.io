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

// Заявка — обычный текст абзацами: питомец, услуги, когда и где. Он же на последнем экране
const low = (v) => (/^(\S\p{Lu}|\S+ \p{Lu})/u.test(v) ? v : v[0].toLowerCase() + v.slice(1))
const order = (S) => {
  const cat = S.pet[2] === 'cat', name = S.name.trim(), fear = S.fear.trim().replace(/\.+$/, '')
  const pet = [cat && x('mCat'), cat ? low(t(S.pet[3])) : t(S.pet[3]), name && `${x('mName')} ${name}`, S.w >= 0 && !cat && x('w')[S.w]].filter(Boolean).join(', ')
  return [
    [`${pet}.`, S.pick.has('calm') && `${fear ? `${x('mFear')} ${low(fear)}` : t(byId('calm').name)}.`],
    [`${chosen(S).map((s, n) => (n ? low(title(S, s)) : title(S, s))).join(', ')}.`],
    [x('mWhen').replace('{d}', day.num(S.day)).replace('{t}', S.time).replace('{s}', t(branch().street)), choice.coffee && x('mCoffee')],
  ].map((l) => l.filter(Boolean))
}
export const message = (S) => [[t(window.SITE.hello)], ...order(S), [x('mPrice'), S.pay === 'pre' ? x('mPre') : S.pay && x('mLater')].filter(Boolean)].map((l) => l.join('\n')).join('\n\n')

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
    <p class="lead">${x('okP')}</p><div class="acts"><a class="btn btn-main" href="${wa()}" target="_blank" rel="noopener">${x('again')}</a>${SALON.payUrl && S.pay === 'pre' ? `<a class="btn btn-line" href="${SALON.payUrl}" target="_blank" rel="noopener">${x('payNow')}</a>` : ''}</div><div class="slip">${order(S).map((l) => `<p>${l.map(esc).join('<br>').replace(/(до|ул\.|на|в) /g, '$1\u00a0')}</p>`).join('')}</div>`,
]
