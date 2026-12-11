import { initLang } from './i18n.js?v=a56dba43'
import { initHero } from './hero.js?v=a56dba43'
import { initVolume } from './volume.js?v=a56dba43'
import { createBasket } from './basket.js?v=a56dba43'
import { initReveal, initWorks, initHours } from './ui.js?v=a56dba43'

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
