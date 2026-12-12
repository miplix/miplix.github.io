import { initLang } from './i18n.js?v=aff0ddaa'
import { initHero } from './hero.js?v=aff0ddaa'
import { initVolume } from './volume.js?v=aff0ddaa'
import { createBasket } from './basket.js?v=aff0ddaa'
import { initReveal, initWorks, initHours, initMap } from './ui.js?v=aff0ddaa'

const S = window.SITE
initLang()
const basket = createBasket(S.whatsapp, S.hello)
document.querySelectorAll('[data-item]').forEach((b) =>
  b.addEventListener('click', () => basket.toggle(b.dataset.item, S.items[b.dataset.item])))
initHero(S)
if (S.levels) initVolume({ levels: S.levels, masters: S.masters, basket })
initWorks(S)
if (S.hours) initHours(S.hours)
initReveal()
initMap()
