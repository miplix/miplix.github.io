import { initLang } from './i18n.js?v=8a3b4e80'
import { initHero } from './hero.js?v=8a3b4e80'
import { initVolume } from './volume.js?v=8a3b4e80'
import { createBasket } from './basket.js?v=8a3b4e80'
import { initReveal, initWorks, initHours } from './ui.js?v=8a3b4e80'

const S = window.SITE
initLang()
const basket = createBasket(S.whatsapp)
document.querySelectorAll('[data-item]').forEach((b) =>
  b.addEventListener('click', () => basket.toggle(b.dataset.item, S.items[b.dataset.item])))
initHero(S)
initVolume({ levels: S.levels, masters: S.masters, basket })
initWorks(S.masters)
initHours(S.hours)
initReveal()
