// Каталог: собаки или кошки, поиск, список пород
import { DOGS, CATS } from './breeds.js'
import { X } from './texts.js'
import { t, lang, onLang } from './i18n.js'
import { rows, small, SHORT } from './rows.js'
import { initCard } from './card.js'

const $ = (s) => document.querySelector(s)
const norm = (s) => s.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

export function initCatalog() {
  const view = { kind: 'dogs', q: '', all: false }, openCard = initCard(), list = $('#list')
  let last = 'dogs||false|ru' // такой список уже собран в странице
  // from — с какой строки питомцы «выглядывают»; при поиске и смене языка список просто меняется
  const draw = (from) => {
    const q = norm(view.q), src = view.kind === 'dogs' ? DOGS : CATS
    const found = src.filter((b) => !q || b[3].some((n) => norm(n).includes(q)))
    const cut = !view.all && !q && found.length > SHORT, key = [view.kind, q, view.all, lang()].join('|')
    if (key !== last) { last = key; list.innerHTML = rows(cut ? found.slice(0, SHORT) : found, from) }
    $('#more').hidden = !cut; $('#none').hidden = found.length > 0
    $('.seg').classList.toggle('cats', view.kind === 'cats')
    document.querySelectorAll('[data-kind]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.kind === view.kind))
    $('.find').hidden = view.kind === 'cats'
  }
  $('.catalog').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return
    if (b.dataset.pet) openCard([...DOGS, ...CATS].find((x) => x[0] === b.dataset.pet), b.querySelector('img'))
    if (b.dataset.kind && b.dataset.kind !== view.kind) { view.kind = b.dataset.kind; view.q = $('#q').value = ''; draw(0) }
    if (b.id === 'more') { view.all = true; draw(SHORT); list.children[SHORT].firstChild.focus({ preventScroll: true }) }
  })
  $('#q').addEventListener('input', (e) => { view.q = e.target.value; draw() })
  onLang(() => {
    document.querySelectorAll('[data-x]').forEach((e) => { e.textContent = t(X[e.dataset.x]) })
    $('#q').placeholder = t(X.search); $('#q').setAttribute('aria-label', t(X.search)); $('#none').textContent = t(X.none)
    draw()
  })
  // остальные породы и кошки — в память сразу после загрузки страницы: по кнопке они открываются уже с фото
  const kept = [], ahead = () => { for (const [id] of [...DOGS.slice(SHORT), ...CATS]) { const m = new Image(); m.src = small(id); m.decode().catch(() => {}); kept.push(m) } }
  document.readyState === 'complete' ? ahead() : addEventListener('load', ahead, { once: true })
  // питомцы выглядывают, когда до каталога докрутили; если он на экране с самого начала — стоят на местах
  let first = true
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) o.disconnect()
    if (e.isIntersecting && !first) [...list.children].forEach((li, i) => { li.style.setProperty('--i', Math.min(i, 14)); li.classList.add('peek') })
    first = false
  }).observe(list)
}
