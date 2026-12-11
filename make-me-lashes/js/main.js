import { initLang } from './i18n.js?v=0dda918d'
import { initHero } from './hero.js?v=0dda918d'
import { initVolume } from './volume.js?v=0dda918d'
import { createBasket } from './basket.js?v=0dda918d'
import { initReveal, initWorks, initHours } from './ui.js?v=0dda918d'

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
