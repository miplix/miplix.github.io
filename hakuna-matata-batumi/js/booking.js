// Окно записи: услуги → где и когда → питомец и предоплата → WhatsApp. Кнопка «Назад» телефона листает шаги
import { face } from './dog.js'
import { MAIN, EXTRA } from './services.js'
import { SALON } from './config.js'
import { t, tr, locale, L } from './i18n.js'
import { ICON } from './icons.js'

const box = document.querySelector('#book'), esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const S = { pet: null, step: 0, pick: new Set(), branch: SALON.branches[0].id, day: 0, time: '', name: '', w: -1, co: -1, pay: 'pre', more: false }
const all = [...MAIN, ...EXTRA]
const dayOf = n => { const d = new Date(); d.setDate(d.getDate() + n); return d }
// Грузинского календаря в части браузеров нет — дни и месяцы пишем сами
const KA = { d: ['კვი', 'ორშ', 'სამ', 'ოთხ', 'ხუთ', 'პარ', 'შაბ'], m: ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ', 'სექ', 'ოქტ', 'ნოე', 'დეკ'] }
const ka = () => L() === 2
const dayName = n => n === 0 ? t('today') : n === 1 ? t('tomorrow') : ka() ? KA.d[dayOf(n).getDay()] : dayOf(n).toLocaleDateString(locale(), { weekday: 'short' })
const dayNum = n => ka() ? `${dayOf(n).getDate()} ${KA.m[dayOf(n).getMonth()]}` : dayOf(n).toLocaleDateString(locale(), { day: 'numeric', month: 'short' }).replace(/\.$/, '')
const past = h => S.day === 0 && +h.slice(0, 2) <= new Date().getHours()
const branch = () => SALON.branches.find(b => b.id === S.branch)

export function message() {
  const pet = [tr(S.pet[3]), S.name.trim(), S.w >= 0 && t('w')[S.w], S.co >= 0 && t('co')[S.co]].filter(Boolean).join(', ')
  return [t('mHello'), '', `${t('mPet')}: ${pet}`, `${t('mSvc')}: ${all.filter(s => S.pick.has(s.id)).map(s => tr(s.name)).join(', ')}`, `${t('salon')}: ${tr(branch().street)}`, `${t('mWhen')}: ${dayNum(S.day)}, ${S.time}`, '', t('mPrice'), t(S.pay === 'pre' ? 'mPre' : 'mLater')].join('\n')
}
const wa = () => `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(message())}`
const opt = (name, val, on, html, cls = '') => `<label class="opt ${cls}"><input type="radio" name="${name}" value="${val}" ${on ? 'checked' : ''}><span>${html}</span></label>`

const STEP = [
  () => `<h2 id="bh">${t('svc')}</h2><div class="svcs">${MAIN.filter(s => s.for.includes(S.pet[2])).map(s => `<label class="svc ${s.id}"><input type="checkbox" value="${s.id}" ${S.pick.has(s.id) ? 'checked' : ''}><i>${ICON[s.icon]}</i><b>${tr(s.name)}</b><p>${tr(s.text)}</p><u>${ICON.check}</u></label>`).join('')}</div>
    <h3>${t('extra')}</h3><div class="extras">${EXTRA.map(s => `<label class="ext"><input type="checkbox" value="${s.id}" ${S.pick.has(s.id) ? 'checked' : ''}><span><b>${tr(s.name)}</b>${s.text ? `<small>${tr(s.text)}</small>` : ''}</span><u>${ICON.check}</u></label>`).join('')}</div>`,
  () => `<h2 id="bh">${t('when')}</h2><h3>${t('salon')}</h3><div class="row two">${SALON.branches.map(b => opt('branch', b.id, b.id === S.branch, tr(b.street), 'wide')).join('')}</div>
    <h3>${t('day')}</h3><div class="row days">${Array.from({ length: 14 }, (_, n) => opt('day', n, n === S.day, `<small>${dayName(n)}</small>${dayNum(n)}`)).join('')}</div>
    <h3>${t('time')}</h3><div class="row times">${SALON.times.map(h => `<label class="opt"><input type="radio" name="time" value="${h}" ${h === S.time ? 'checked' : ''} ${past(h) ? 'disabled' : ''}><span>${h}</span></label>`).join('')}</div><p class="note">${t('timeNote')}</p>`,
  () => `<h2 id="bh">${t('about')}</h2><label class="field"><span>${t('name')}</span><input id="petname" maxlength="40" autocomplete="off" value="${esc(S.name)}"></label>
    ${S.pet[2] === 'cat' ? '' : `<h3>${t('weight')}</h3><div class="row two">${t('w').map((x, n) => opt('w', n, n === S.w, x)).join('')}</div>`}
    <h3>${t('coat')}</h3><div class="row">${t('co').map((x, n) => opt('co', n, n === S.co, x)).join('')}</div>
    <h3>${t('pay')}</h3><div class="pays">${[['pre', 'pre', 'preNote'], ['later', 'later', 'laterNote']].map(([v, a, b]) => opt('pay', v, S.pay === v, `<b>${t(a)}</b><small>${t(b)}</small>`, 'pay')).join('')}</div>`,
  () => `<div class="ok">${face(S.pet[4])}<h2 id="bh">${t('okH')}</h2><p>${t('okP')}</p><a class="btn ghost" href="${wa()}" target="_blank" rel="noopener">${t('again')}</a>${SALON.payUrl && S.pay === 'pre' ? `<a class="btn" href="${SALON.payUrl}" target="_blank" rel="noopener">${t('payNow')}</a>` : ''}</div>`,
]
function foot() {
  const ok = [S.pick.size > 0, !!S.time, true][S.step], f = box.querySelector('.foot')
  if (S.step > 2) { f.hidden = true; return }
  f.hidden = false
  f.innerHTML = `<span>${S.step === 0 ? `${t('chosen')}: ${S.pick.size}` : S.step === 1 ? (S.time ? `${dayNum(S.day)}, ${S.time}` : '') : ''}</span>` + (S.step === 2 ? `<a class="btn" id="send" href="${wa()}" target="_blank" rel="noopener">${t('send')}</a>` : `<button class="btn" id="next" ${ok ? '' : 'disabled'}>${t('next')}</button>`)
}
function draw(dir = 0) {
  if (!S.pet) return
  const [, , , name, look] = S.pet
  box.innerHTML = `<div class="bar"><button class="ib" id="prev" aria-label="${t('back')}" ${S.step === 0 || S.step === 3 ? 'hidden' : ''}>${ICON.back}</button><div class="mini">${face(look)}</div><b>${tr(name)}</b><button class="ib" id="shut" aria-label="${t('close')}">${ICON.x}</button><i class="prog" style="--p:${(S.step + 1) / 4}"></i></div><div class="body" data-dir="${dir}">${STEP[S.step]()}</div><div class="foot"></div>`
  foot()
}
export const redraw = () => { if (box.open) draw() }
export function openPet(b) {
  if (S.pet !== b) S.pick.clear()
  Object.assign(S, { pet: b, step: 0 }); if (S.time && past(S.time)) S.time = ''
  draw(); box.showModal(); history.pushState({ step: 0 }, '')
}
const go = n => { S.step = n; history.pushState({ step: n }, ''); draw(1) }
const shut = () => history.go(-(history.state?.step ?? 0) - 1)
addEventListener('popstate', e => { const n = e.state?.step; if (n == null || !S.pet) { box.close(); return } if (!box.open) box.showModal(); const d = n > S.step ? 1 : -1; S.step = n; draw(d) })
if (history.state?.step != null) history.replaceState(null, '')
box.addEventListener('cancel', e => { e.preventDefault(); shut() })
box.addEventListener('click', e => {
  if (e.target === box) return shut()
  const b = e.target.closest('button,a'); if (!b) return
  if (b.id === 'shut') shut()
  if (b.id === 'prev') history.back()
  if (b.id === 'next') go(S.step + 1)
  if (b.id === 'send') setTimeout(() => go(3), 350)
})
box.addEventListener('input', e => {
  const { name, value, type, id, checked } = e.target
  if (id === 'petname') S.name = value
  else if (type === 'checkbox') S.pick[checked ? 'add' : 'delete'](value)
  else if (name === 'day') { S.day = +value; if (S.time && past(S.time)) S.time = ''; const y = box.querySelector('.days').scrollLeft, top = box.querySelector('.body').scrollTop; draw(); box.querySelector('.days').scrollLeft = y; box.querySelector('.body').scrollTop = top; return }
  else if (name === 'w' || name === 'co') S[name] = +value
  else S[name] = value
  foot()
})
