// Каталог: собаки или кошки, поиск, список пород
import { DOGS, CATS } from './breeds.js?v=15'
import { X } from './texts.js?v=15'
import { t, onLang } from './i18n.js?v=15'
import { initCard } from './card.js?v=15'

const $ = (s) => document.querySelector(s), SHORT = 12
const norm = (s) => s.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

export function initCatalog() {
  const view = { kind: 'dogs', q: '', all: false }, openCard = initCard(), list = $('#list')
  // from — с какой строки питомцы «выглядывают»; при поиске и смене языка список просто меняется
  const draw = (from = Infinity) => {
    const q = norm(view.q), src = view.kind === 'dogs' ? DOGS : CATS
    const found = src.filter((b) => !q || b[3].some((n) => norm(n).includes(q)))
    const cut = !view.all && !q && found.length > SHORT, shown = cut ? found.slice(0, SHORT) : found
    list.innerHTML = shown.map((b, i) => `<li${i >= from ? ` class="peek" style="--i:${Math.min(i - from, 14)}"` : ''}><button data-pet="${b[0]}"><img src="img/pets/${b[0]}.webp?v=15" alt="" width="176" height="160" ${i > 11 ? 'loading="lazy"' : ''} decoding="async"><span>${t(b[3])}</span></button></li>`).join('')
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
  // первый показ: питомцы выглядывают, когда до каталога докрутили
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); draw(0) } }, { rootMargin: '0px 0px -12%' }).observe(list)
}
