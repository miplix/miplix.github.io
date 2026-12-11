import { initLang } from './i18n.js?v=feaf45d2'
import { initHero } from './hero.js?v=feaf45d2'
import { initVolume } from './volume.js?v=feaf45d2'
import { createBasket } from './basket.js?v=feaf45d2'
import { initReveal, initWorks, initHours } from './ui.js?v=feaf45d2'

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
