import { face } from './dog.js'
import { DOGS, CATS } from './breeds.js'
import { SALON } from './config.js'
import { T, t, tr, L, LANGS, setLang } from './i18n.js'
import { ICON } from './icons.js'
import { hero } from './hero.js'
import { openPet, redraw } from './booking.js'

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]
const view = { kind: 'dogs', size: 'all', q: '', all: false }, SHORT = 12
const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

function grid() {
  const src = view.kind === 'dogs' ? DOGS : CATS, q = norm(view.q)
  let list = src.filter(b => (view.kind === 'cats' || view.size === 'all' || b[1] === view.size) && (!q || b[3].some(n => norm(n).includes(q))))
  const cut = view.kind === 'dogs' && !view.all && !q && view.size === 'all' && list.length > SHORT
  if (cut) list = list.slice(0, SHORT)
  $('#grid').innerHTML = list.map((b, i) => `<button class="pet p${src.indexOf(b) % 5}" data-pet="${b[0]}" style="--i:${Math.min(i, 14)}">${face(b[4])}<span>${tr(b[3])}</span></button>`).join('')
  $('#none').hidden = !!list.length; $('#more').hidden = !cut
  $('#sizes').hidden = $('#find').hidden = view.kind === 'cats'
  $$('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === view.kind))
  $$('[data-size]').forEach(b => b.setAttribute('aria-pressed', b.dataset.size === view.size))
}
function texts() {
  document.documentElement.lang = LANGS[L()]; document.title = t('title')
  $$('[data-t]').forEach(e => { e.textContent = t(e.dataset.t) })
  $$('[data-ph]').forEach(e => { e.placeholder = t(e.dataset.ph); e.setAttribute('aria-label', t(e.dataset.ph)) })
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === LANGS[L()]))
  $('#branches').innerHTML = SALON.branches.map((b, i) => `<li class="p${i ? 2 : 1}"><h3>${tr(b.street)}</h3>${b.hours ? `<p>${tr(b.hours)}</p>` : ''}<a href="${b.map}" target="_blank" rel="noopener">${ICON.pin}${t('route')}</a></li>`).join('')
  $$('[data-wa]').forEach(a => { a.href = `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(t('mHello'))}` })
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return
  const d = b.dataset
  if (d.pet) return openPet([...DOGS, ...CATS].find(x => x[0] === d.pet))
  if (d.lang) { setLang(d.lang); texts(); grid(); redraw(); say() }
  if (d.kind) { view.kind = d.kind; view.q = $('#q').value = ''; grid() }
  if (d.size) { view.size = d.size; grid() }
  if (b.id === 'more') { view.all = true; grid() }
})
$('#q').addEventListener('input', e => { view.q = e.target.value; grid() })
$('#find').insertAdjacentHTML('afterbegin', ICON.find)
$$('[data-ic]').forEach(e => { e.innerHTML = ICON[e.dataset.ic] })
const say = hero($('.stage'), $('#cap'))
texts(); grid()
const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
$$('.rise').forEach(e => io.observe(e))
if (Object.values(T).some(v => v.length !== 3)) console.error('i18n: не хватает перевода')
