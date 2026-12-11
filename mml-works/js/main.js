// Простые варианты: язык, отметки в прайсе → сообщение в WhatsApp, часы работы, фильтр работ.
import { initLang, onLang, price, t } from './i18n.js?v=2d6b9bdf'
import { initHours } from './ui.js?v=2d6b9bdf'

const S = window.SITE, picked = new Set(), rows = [...document.querySelectorAll('[data-item]')]
initLang()

function update() {
  const list = [...picked].map((id) => S.items[id]), bar = document.querySelector('.bar')
  document.querySelectorAll('[data-wa]').forEach((a) => {
    const what = [a.dataset.wa && t(['мастер', 'artist', 'ოსტატი']) + ' ' + t(S.masters[a.dataset.wa]), ...list.map((x) => t(x.name))].filter(Boolean).join('; ')
    const text = what
      ? t([`Здравствуйте! Хочу записаться: ${what}. Когда есть свободное время?`, `Hello! I would like to book: ${what}. When do you have a free slot?`, `გამარჯობა! მინდა ჩავეწერო: ${what}. როდის გაქვთ თავისუფალი დრო?`])
      : t(['Здравствуйте! Хочу записаться. Когда есть свободное время?', 'Hello! I would like to book a visit. When do you have a free slot?', 'გამარჯობა! მინდა ჩავეწერო. როდის გაქვთ თავისუფალი დრო?'])
    a.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`
  })
  rows.forEach((b) => b.setAttribute('aria-pressed', picked.has(b.dataset.item)))
  if (!bar) return
  bar.classList.toggle('show', list.length > 0)
  bar.querySelector('.bar-sum').textContent = list.length ? `${list.length} · ${price(list.reduce((a, x) => a + x.gel, 0), list.some((x) => x.from))}` : ''
}
rows.forEach((b) => b.addEventListener('click', () => {
  const id = b.dataset.item, had = picked.has(id)
  if (id.startsWith('vol')) [...picked].filter((k) => k.startsWith('vol')).forEach((k) => picked.delete(k)) // объём один
  had ? picked.delete(id) : picked.add(id)
  update()
}))
onLang(update)

const chips = [...document.querySelectorAll('[data-by]')]
chips.forEach((c) => c.addEventListener('click', () => {
  chips.forEach((x) => x.setAttribute('aria-pressed', x === c))
  document.querySelectorAll('[data-m]').forEach((f) => { f.hidden = c.dataset.by !== 'all' && f.dataset.m !== c.dataset.by })
}))
if (document.querySelector('.now')) initHours(S.hours)
