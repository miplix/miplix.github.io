// Каталог: собаки или кошки, поиск, список пород
import { DOGS, CATS } from './breeds.js?v=12'
import { X } from './texts.js?v=12'
import { t, onLang } from './i18n.js?v=12'
import { initCard } from './card.js?v=12'

const $ = (s) => document.querySelector(s), SHORT = 12
const norm = (s) => s.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

export function initCatalog() {
  const view = { kind: 'dogs', q: '', all: false }, openCard = initCard()
  const draw = () => {
    const q = norm(view.q), src = view.kind === 'dogs' ? DOGS : CATS
    const found = src.filter((b) => !q || b[3].some((n) => norm(n).includes(q)))
    const cut = !view.all && !q && found.length > SHORT, list = cut ? found.slice(0, SHORT) : found
    $('#list').innerHTML = list.map((b) => `<li><button data-pet="${b[0]}"><img src="img/pets/${b[0]}.webp" alt="" width="176" height="160" loading="lazy" decoding="async"><span>${t(b[3])}</span></button></li>`).join('')
    $('#more').hidden = !cut; $('#none').hidden = found.length > 0
    document.querySelectorAll('[data-kind]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.kind === view.kind))
    $('.find').hidden = view.kind === 'cats'
  }
  $('.catalog').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return
    if (b.dataset.pet) openCard([...DOGS, ...CATS].find((x) => x[0] === b.dataset.pet))
    if (b.dataset.kind) { view.kind = b.dataset.kind; view.q = $('#q').value = ''; draw() }
    if (b.id === 'more') { view.all = true; draw() }
  })
  $('#q').addEventListener('input', (e) => { view.q = e.target.value; draw() })
  onLang(() => {
    document.querySelectorAll('[data-x]').forEach((e) => { e.textContent = t(X[e.dataset.x]) })
    $('#q').placeholder = t(X.search); $('#q').setAttribute('aria-label', t(X.search)); $('#none').textContent = t(X.none)
    draw()
  })
}
