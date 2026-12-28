// Два салона: карточки с контактами и общая карта. Выбор салона подводит карту ко входу и попадает в запись
import { SALON } from './config.js'
import { X } from './texts.js'
import { t, onLang } from './i18n.js'
import { choice, choose, onChoice } from './choice.js'
import { createMap, world } from './map.js'

const PIN = '<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M20 51C8 35 2 28 2 19a18 18 0 0 1 36 0c0 9-6 16-18 32z" fill="currentColor"/><g class="pin-paw"><ellipse cx="20" cy="24" rx="6" ry="4.800"/><circle cx="11.500" cy="19.500" r="2.500"/><circle cx="16.500" cy="14" r="2.700"/><circle cx="23.500" cy="14" r="2.700"/><circle cx="28.500" cy="19.500" r="2.500"/></g></svg>'
const min = (h) => { const [a, b] = h.split(':'); return +a * 60 + +b }

function openNow({ from, to }) {
  const [h, m] = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tbilisi' }).format(new Date()).split(':')
  const now = +h * 60 + +m
  return now >= min(from) && now < min(to)
}

export function initSalons() {
  const places = document.querySelector('.places'), city = document.querySelector('.city'), $ = (q) => city.querySelector(q)
  const hello = (b) => `${t(window.SITE.hello)}\n${t(X.salon)}: ${t(b.street)}`
  const doors = Object.fromEntries(SALON.branches.map((b) => [b.id, b.point.split(',').map(Number)]))
  const map = createMap(city, view)
  let near = '' // к какому салону подвели карту

  // метки и стрелка к двери стоят на карте при любом масштабе
  function view({ at, s, W }) {
    const all = map.marks(), m = all.find((x) => x.id === choice.branch), on = s > .17
    city.querySelectorAll('.pin').forEach((e) => {
      const n = all.find((x) => x.id === e.dataset.branch), [a, b] = at(n.door), l = e.lastChild
      n.w = l.offsetWidth; n.dx = a < 0 || a > W ? 0 : Math.max(8 + n.w / 2 - a, Math.min(0, W - 8 - n.w / 2 - a)) // подпись не уходит за край
      e.style.left = a + 'px'; e.style.top = b + 'px'; l.style.transform = `translateX(${n.dx}px)`
    })
    all.forEach((x) => { x.path = null }); $('.map-way').classList.toggle('on', on); if (!on) return
    const p = m.way.map(at), n = p.length - 1, r = 16
    m.path = p.slice(1).flatMap((q, i) => [0, .2, .4, .6, .8, 1].map((k) => [p[i][0] + (q[0] - p[i][0]) * k, p[i][1] + (q[1] - p[i][1]) * k, 16, 16]))
    let d = `M${p[0]}`; for (let i = 1; i < n; i++) { const [a, b, c] = [p[i - 1], p[i], p[i + 1]], cut = (u) => { const l = Math.hypot(u[0] - b[0], u[1] - b[1]), k = Math.min(r, l / 2) / (l || 1); return [b[0] + (u[0] - b[0]) * k, b[1] + (u[1] - b[1]) * k] }; d += `L${cut(a)}Q${b} ${cut(c)}` }
    d += `L${p[n]}`; $('.way-bg').setAttribute('d', d); $('.way-line').setAttribute('d', d)
    const w = Math.atan2(p[n][1] - p[n - 1][1], p[n][0] - p[n - 1][0]), h = (q) => [p[n][0] - 15 * Math.cos(w + q), p[n][1] - 15 * Math.sin(w + q)]
    $('.way-tip').setAttribute('d', `M${h(.6)}L${p[n]}L${h(-.6)}`)
  }
  const tip = (m) => Object.assign([...m.door], { tip: true })
  const both = (ms) => { near = ''; map.fit(map.marks().map((m) => tip(m)), .3, city.clientWidth < 600 ? 64 : 190, ms) }
  const come = (ms) => { const m = map.marks().find((x) => x.id === choice.branch); small = city.clientWidth < 600; near = m.id; map.fit([...m.way.slice(small ? 1 : 0), tip(m), ...m.wall, ...m.see], small ? .5 : .6, small ? 34 : 110, ms) }
  const mark = () => {
    document.querySelectorAll('.place, .pin').forEach((e) => e.classList.toggle('on', e.dataset.branch === choice.branch))
    document.querySelectorAll('.place-pick, .pin').forEach((e) => e.setAttribute('aria-pressed', e.closest('[data-branch]').dataset.branch === choice.branch))
    map.mark(choice.branch)
  }
  const draw = () => {
    places.innerHTML = SALON.branches.map((b) => {
      const open = openNow(b.hours)
      return `<article class="place" data-branch="${b.id}"><button class="place-pick"><i></i><b>${t(b.street)}${b.way ? `<small>${t(b.way)}</small>` : ''}</b></button>
<p class="now ${open ? 'open' : ''}">${t(X[open ? 'open' : 'closed'])}${open ? b.hours.to : b.hours.from}</p>
<dl><div><dt>${t(X.hours)}</dt><dd>${t(b.hours.text)}</dd></div><div><dt>${t(b.phone.replace(/\D/g, '') === b.whatsapp ? X.phone : X.tel)}</dt><dd><a href="tel:${b.phone.replace(/ /g, '')}">${b.phone}</a></dd></div></dl>
<div class="place-acts"><button class="btn btn-main" data-here>${t(X.here)}</button><a class="btn btn-line" href="https://wa.me/${b.whatsapp}?text=${encodeURIComponent(hello(b))}" target="_blank" rel="noopener">WhatsApp</a><a class="btn btn-line" href="https://www.google.com/maps/dir/?api=1&destination=${b.point}" target="_blank" rel="noopener">${t(X.route)}</a></div></article>`
    }).join('')
    city.querySelectorAll('.pin').forEach((e) => e.remove())
    city.insertAdjacentHTML('beforeend', SALON.branches.map((b, i) => `<button class="pin" data-branch="${b.id}" style="--i:${i}">${PIN}<span>${t(b.street)}</span></button>`).join(''))
    ;['plus', 'minus', 'both'].forEach((k, i) => city.querySelectorAll('.zoom-map button')[i].setAttribute('aria-label', t(X[k])))
    mark()
  }
  const go = (id) => { choose({ branch: id }); if (map.ready()) come() }
  places.addEventListener('click', (e) => {
    const card = e.target.closest('.place'); if (!card || e.target.closest('a')) return
    if (e.target.closest('[data-here]')) { choose({ branch: card.dataset.branch }); return document.querySelector('#catalog').scrollIntoView() }
    go(card.dataset.branch)
  })
  city.addEventListener('click', (e) => {
    const p = e.target.closest('.pin'), z = e.target.closest('[data-z]')
    if (p) go(p.dataset.branch); else if (z && map.ready()) +z.dataset.z ? map.zoom(+z.dataset.z) : both()
  })
  onChoice(mark); onLang(draw)
  new ResizeObserver(() => { if (map.size() && map.ready()) map.touched() ? map.redraw() : near ? come(0) : both(0) }).observe(city)
  // карта грузится, когда до неё почти долистали; сеть подвела — пробуем ещё
  const load = (n) => map.load(`img/map.json?v=${V}`, doors).then(() => { both(0); mark(); city.classList.add('ready'); document.fonts?.ready.then(map.redraw) }).catch(() => { if (n) setTimeout(load, 4000, n - 1) })
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); load(5) } }, { rootMargin: '900px' }).observe(city)
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { city.classList.add('in'); o.disconnect() } }, { threshold: 0.35 }).observe(city)
}
