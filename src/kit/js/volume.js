// Ползунок объёма: цена и время меняются на ходу, выбор уходит в заявку.
import { t, price, time, onLang } from './i18n.js'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches

export function initVolume({ levels, basket }) {
  const root = document.querySelector('.volume'), range = root.querySelector('input'), pick = root.querySelector('.vol-pick')
  const out = { name: root.querySelector('.vol-name'), gel: root.querySelector('.vol-gel'), min: root.querySelector('.vol-min') }
  let i = +range.value, gel = levels[i].gel, raf = 0

  const text = () => {
    const l = levels[i]
    out.name.textContent = t(l.name); out.min.textContent = time(l.min)
    out.gel.textContent = price(Math.round(gel), true)
    range.setAttribute('aria-valuetext', `${t(l.name)}, ${price(l.gel, true)}`)
    range.style.setProperty('--k', i / (levels.length - 1))
    pick.setAttribute('aria-pressed', basket.has('vol' + i))
    pick.textContent = basket.has('vol' + i) ? t(['Выбрано', 'Selected', 'არჩეულია']) : t(['Выбрать', 'Select', 'არჩევა'])
  }
  const roll = () => {
    const to = levels[i].gel
    gel = still || Math.abs(to - gel) < 0.5 ? to : gel + (to - gel) * 0.2
    out.gel.textContent = price(Math.round(gel), true)
    if (gel !== to) raf = requestAnimationFrame(roll)
  }
  range.addEventListener('input', () => { i = +range.value; text(); cancelAnimationFrame(raf); roll() })
  pick.addEventListener('click', () => basket.toggle('vol' + i, levels[i], 'vol'))
  basket.on(text); onLang(text)
}
