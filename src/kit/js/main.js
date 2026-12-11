import { initLang } from './i18n.js'
import { initHero } from './hero.js'
import { initVolume } from './volume.js'
import { createBasket } from './basket.js'
import { initReveal, initWorks, initHours, initMap } from './ui.js'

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
