import { initLang } from './i18n.js'
import { initHero } from './hero-lash.js'
import { initVolume } from './volume.js'
import { createBasket } from './basket.js'
import { initReveal, initWorks, initHours } from './ui.js'

const S = window.SITE
initLang()
const basket = createBasket(S.whatsapp)
document.querySelectorAll('[data-item]').forEach((b) =>
  b.addEventListener('click', () => basket.toggle(b.dataset.item, S.items[b.dataset.item])))
initHero(S)
initVolume({ levels: S.levels, theme: S.theme, basket })
initWorks(S.masters)
initHours(S.hours)
initReveal()
