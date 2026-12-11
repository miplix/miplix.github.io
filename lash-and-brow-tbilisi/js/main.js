import { initLang } from './i18n.js?v=bf8bec3f'
import { initHero } from './hero.js?v=bf8bec3f'
import { initVolume } from './volume.js?v=bf8bec3f'
import { createBasket } from './basket.js?v=bf8bec3f'
import { initReveal, initWorks, initHours } from './ui.js?v=bf8bec3f'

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
