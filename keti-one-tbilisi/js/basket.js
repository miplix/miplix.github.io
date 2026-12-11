// Выбранные услуги → готовое сообщение в WhatsApp.
import { t, price, onLang } from './i18n.js?v=a56dba43'

export function createBasket(phone, hello) {
  const items = new Map(), subs = []
  const bar = document.querySelector('.bar'), sum = bar.querySelector('.bar-sum')
  const links = document.querySelectorAll('[data-wa]')

  function update() {
    const list = [...items.values()].map((x) => t(x.name)), total = [...items.values()].reduce((s, x) => s + x.gel, 0)
    const text = list.length && hello
      ? `${t(hello)} ${t(['Интересует:', 'Interested in:', 'მაინტერესებს:'])} ${list.join('; ')}.`
      : list.length
      ? t([`Здравствуйте! Хочу записаться: ${list.join('; ')}. Когда есть свободное время?`,
           `Hello! I would like to book: ${list.join('; ')}. When do you have a free slot?`,
           `გამარჯობა! მინდა ჩავეწერო: ${list.join('; ')}. როდის გაქვთ თავისუფალი დრო?`])
      : hello ? t(hello) : t(['Здравствуйте! Хочу записаться. Когда есть свободное время?', 'Hello! I would like to book a visit. When do you have a free slot?', 'გამარჯობა! მინდა ჩავეწერო. როდის გაქვთ თავისუფალი დრო?'])
    links.forEach((a) => { a.href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}` })
    bar.classList.toggle('full', list.length > 0); document.documentElement.classList.toggle('has-pick', list.length > 0)
    sum.textContent = list.length ? `${list.length} · ${price(total, [...items.values()].some((x) => x.from !== 0))}` : ''
    document.querySelectorAll('[data-item]').forEach((b) => b.setAttribute('aria-pressed', items.has(b.dataset.item)))
    subs.forEach((fn) => fn())
  }
  const api = {
    has: (id) => items.has(id),
    on: (fn) => subs.push(fn),
    toggle(id, item, group) {
      const had = items.has(id)
      if (group) [...items.keys()].filter((k) => k.startsWith(group)).forEach((k) => items.delete(k))
      had ? items.delete(id) : items.set(id, item)
      update()
    },
  }
  bar.querySelector('.bar-clear').addEventListener('click', () => { items.clear(); update() })
  // в разделе объёма своя кнопка записи: плавающая там только закрывала бы ступени
  const volume = document.querySelector('.volume'), hero = document.querySelector('.hero'), end = document.querySelector('.contact')
  let pastHero = false, atEnd = false, inVolume = false
  const show = () => bar.classList.toggle('show', pastHero && !atEnd && !inVolume)
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; show() }, { rootMargin: '-30% 0px 0px' }).observe(hero)
  new IntersectionObserver(([e]) => { atEnd = e.isIntersecting || e.boundingClientRect.top < 0; show() }).observe(end)
  if (volume) new IntersectionObserver(([e]) => { inVolume = e.isIntersecting; show() }, { rootMargin: '-12% 0px -12%' }).observe(volume)
  onLang(update)
  return api
}
