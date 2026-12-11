import { initLang } from './i18n.js?v=8c8d2b03'
import { initHero } from './hero.js?v=8c8d2b03'
import { initVolume } from './volume.js?v=8c8d2b03'
import { createBasket } from './basket.js?v=8c8d2b03'
import { initReveal, initWorks, initHours } from './ui.js?v=8c8d2b03'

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
