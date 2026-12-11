// Три языка: [ru, en, ka]. Статичные тексты лежат в window.T, номер — в data-t.
const CODES = ['ru', 'en', 'ka']
const subs = []
let cur = 0

export const t = (x) => (Array.isArray(x) ? x[cur] : x)
export const lang = () => CODES[cur]
export const onLang = (fn) => { subs.push(fn); fn() }

export const price = (gel, from) =>
  from ? t([`от ${gel} ₾`, `from ${gel} ₾`, `${gel} ₾-დან`]) : `${gel} ₾`

// подпись к работе: у студии — мастер, у одного мастера — услуга
export const byline = ({ masters, artist }, id) => (masters[id] ? (artist ? t(['Мастер', 'Artist', 'ოსტატი']) + ': ' : '') + t(masters[id]) : '')

export function time(min) {
  const h = Math.floor(min / 60), m = min % 60
  const u = t([['ч', 'мин'], ['h', 'min'], ['სთ', 'წთ']])
  return [h && `${h} ${u[0]}`, m && `${m} ${u[1]}`].filter(Boolean).join(' ')
}

function apply(i, save) {
  cur = i
  document.documentElement.lang = CODES[i]
  document.title = t(window.TITLE)
  document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = window.T[e.dataset.t][i] })
  document.querySelectorAll('[data-ta]').forEach((e) => e.setAttribute('aria-label', window.T[e.dataset.ta][i]))
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === CODES[i]))
  if (save) { try { localStorage.setItem('lang', CODES[i]) } catch {} }
  subs.forEach((fn) => fn())
}

export function initLang() {
  const q = new URLSearchParams(location.search).get('lang')
  let saved = null
  try { saved = localStorage.getItem('lang') } catch {}
  const nav = (navigator.language || 'en').slice(0, 2)
  const guess = ['ru', 'uk', 'be', 'kk'].includes(nav) ? 'ru' : nav === 'ka' ? 'ka' : 'en'
  apply(Math.max(0, CODES.indexOf([q, saved, guess].find((c) => CODES.includes(c)))), false)
  document.querySelectorAll('[data-lang]').forEach((b) =>
    b.addEventListener('click', () => apply(CODES.indexOf(b.dataset.lang), true)))
}
