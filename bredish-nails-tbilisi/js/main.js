import { initLang } from './i18n.js?v=ee2022db'
import { initHero } from './hero.js?v=ee2022db'
import { initVolume } from './volume.js?v=ee2022db'
import { createBasket } from './basket.js?v=ee2022db'
import { initReveal, initWorks, initHours } from './ui.js?v=ee2022db'

const S = window.SITE
initLang()
const basket = createBasket(S.whatsapp)
document.querySelectorAll('[data-item]').forEach((b) =>
  b.addEventListener('click', () => basket.toggle(b.dataset.item, S.items[b.dataset.item])))
initHero(S)
if (S.levels) initVolume({ levels: S.levels, masters: S.masters, basket })
initWorks(S)
if (S.hours) initHours(S.hours)
initReveal()
