import { initLang } from './i18n.js?v=752dbda7'
import { initHero } from './hero.js?v=752dbda7'
import { initVolume } from './volume.js?v=752dbda7'
import { createBasket } from './basket.js?v=752dbda7'
import { initReveal, initWorks, initHours, initMap } from './ui.js?v=752dbda7'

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
