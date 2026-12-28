// Первый шаг записи: услуги. Что уже входит в отмеченную услугу, второй раз не выбирается
import { MAIN, EXTRA, GUARD } from './services.js'
import { fits, bases, base, cover, inside, toggle, byId } from './rules.js'
import { X } from './texts.js'
import { t } from './i18n.js'

export const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

const x = (k) => t(X[k])
const SHIELD = '<svg class="shield" viewBox="0 0 64 72" aria-hidden="true"><path class="plate" d="M32 3 58 12v22c0 17-11 28-26 35C17 62 6 51 6 34V12z"/><g class="mark"><ellipse cx="32" cy="42" rx="10" ry="8"/><ellipse cx="18.500" cy="33" rx="4" ry="5"/><ellipse cx="27" cy="25.500" rx="4" ry="5.200"/><ellipse cx="37" cy="25.500" rx="4" ry="5.200"/><ellipse cx="45.500" cy="33" rx="4" ry="5"/></g></svg>'

const row = (S) => (s) => `<li class="item" data-svc="${s.id}"><div class="line"><label><input type="checkbox" name="svc" value="${s.id}"><i></i><span><b>${t(s.name)}</b>${s.hint ? `<small>${t(s.hint)}</small>` : ''}<small class="why"></small></span></label>${s.text ? `<button class="ask" aria-expanded="false" aria-controls="in-${s.id}">${x('inside')}</button>` : ''}</div>${s.text ? `<div class="fold" id="in-${s.id}" inert><p>${t(s.text)}</p></div>` : ''}${s.id === 'spa' ? '<div class="fold spa" inert><div></div></div>' : ''}${s.id === 'calm' ? `<div class="fold fear" inert><div><input id="fear" class="field" maxlength="120" autocomplete="off" aria-label="${t(s.hint)}" placeholder="${x('fearEx')}" value="${esc(S.fear)}"></div></div>` : ''}</li>`

export const pickHtml = (S) => `<ul class="items">${fits(S, MAIN).map(row(S)).join('')}</ul>
<label class="guard" data-svc="bugs"><input type="checkbox" name="svc" value="bugs">${SHIELD}<span><b>${t(GUARD.name)}</b><small>${t(GUARD.text)}</small><small class="hint">${x('guard')}</small></span><i></i></label>
<details class="extra" ${S.more ? 'open' : ''}><summary><span>${x('extra')}<small></small></span></summary><ul class="items">${fits(S, EXTRA).map(row(S)).join('')}</ul></details>`

const spaHtml = (S) => {
  const b = bases(S), now = base(S)
  return `${b.length > 1 ? `<h4>${x('spaBase')}</h4><div class="opts">${b.map((s) => `<label class="opt"><input type="radio" name="base" value="${s.id}" ${s === now ? 'checked' : ''}><span>${t(s.plus)}</span></label>`).join('')}</div>` : ''}
<h4>${x('spaIn')}</h4><ul class="inner">${[...(b.length > 1 ? [] : [now]), ...inside()].map((s) => `<li>${t(s.name)}</li>`).join('')}</ul>`
}
const fold = (e, open) => { e.classList.toggle('open', open); e.inert = !open }
const put = (e, text) => { if (e.textContent !== text) e.textContent = text }

// Приводит строки в порядок после каждого нажатия, ничего не перерисовывая
export function syncPick(box, S) {
  let covered = 0
  box.querySelectorAll('[data-svc]').forEach((e) => {
    const id = e.dataset.svc, by = cover(S, id), input = e.querySelector('[name=svc]')
    const other = by?.id === 'spa' && bases(S).some((s) => s.id === id) && base(S).id !== id // основа, которую в SPA не выбрали
    if (by && !other && e.closest('.extra')) covered++
    input.disabled = !!by; input.checked = by ? !other : S.pick.has(id)
    e.classList.toggle('in', !!by && !other); e.classList.toggle('off', other)
    const why = e.querySelector('.why')
    if (why && by) put(why, other ? x('viaSpa') : by.id === 'spa' ? x('inSpa') : x('inOther').replace('%', t(by.name)))
    why?.classList.toggle('show', !!by)
  })
  const spa = box.querySelector('.spa')
  if (spa) {
    const on = S.pick.has('spa')
    if (on && !spa.classList.contains('open')) spa.firstChild.innerHTML = spaHtml(S)
    fold(spa, on); spa.closest('.item').classList.toggle('lead-in', on)
  }
  fold(box.querySelector('.fear'), S.pick.has('calm'))
  put(box.querySelector('.extra summary small'), covered ? x('spaCount') + covered : '')
}

// Нажатия первого шага. Вернёт true, если нажатие обработано здесь
export function pickClick(e, box, S, nudge) {
  const ask = e.target.closest('.ask')
  if (ask) {
    const p = box.querySelector('#' + ask.getAttribute('aria-controls')), open = !p.classList.contains('open')
    fold(p, open); ask.setAttribute('aria-expanded', open); return true
  }
  const row = e.target.closest('.item.in, .item.off'); if (!row || e.target.closest('.fold')) return false
  const id = row.dataset.svc, by = cover(S, id)
  // нажали на вид ухода, который меняется внутри SPA, — меняем его там
  if (row.classList.contains('off')) { S.base = id; const r = box.querySelector(`[name=base][value=${id}]`); if (r) r.checked = true; syncPick(box, S) }
  nudge(box.querySelector(`[data-svc=${by.id}]`)); return true
}
export function pickInput({ name, value, checked }, S) {
  if (name === 'base') S.base = value
  else if (name === 'svc') toggle(S, value, checked)
  else return false
  return true
}
// Для заявки: SPA-день с выбранной основой
export const title = (S, s) => (s.id === 'spa' ? `${t(s.name)} (${t(base(S).plus).toLowerCase()})` : t(byId(s.id).name))
