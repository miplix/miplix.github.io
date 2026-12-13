import { initLang } from './i18n.js?v=91afaa42'
import { initHero } from './hero.js?v=91afaa42'
import { initVolume } from './volume.js?v=91afaa42'
import { createBasket } from './basket.js?v=91afaa42'
import { initReveal, initWorks, initHours, initMap } from './ui.js?v=91afaa42'

const S = window.SITE
// Фото не пришло (сбой сети, GitHub «занят») — три повтора с паузой; не вышло — убираем его, а не показываем «?»
document.querySelectorAll('.shot img, .tile img').forEach((m) => {
  const drop = () => { m.closest('.tile')?.classList.add('gone'); m.dispatchEvent(new Event('gone')) }
  const bad = () => { // повторы — отдельной загрузкой, чтобы запоздалая ошибка первой не сосчиталась второй
    if (m.dataset.again) return
    m.dataset.again = '1'
    let n = 0
    const again = () => {
      const t = new Image()
      t.onload = () => { m.src = t.src }
      t.onerror = () => (++n < 3 ? setTimeout(again, n * 1500) : drop()) // GitHub бывает «занят» (503) пару секунд
      t.src = m.getAttribute('src').split('?')[0] + '?again=' + Date.now()
    }
    again()
  }
  m.addEventListener('error', bad)
  if (m.complete && !m.naturalWidth && m.getAttribute('src')) bad()
})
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
