import { initDialogs } from './dialog.js'
import { initLang } from './i18n.js'
import { initHero } from './hero.js'
import { initCatalog } from './catalog.js'
import { initCoffee } from './coffee.js'
import { initSalons } from './salons.js'
import { initBar } from './bar.js'
import { initReveal, initWorks } from './ui.js'

const S = window.SITE
try { sessionStorage.removeItem('again') } catch (e) {} // скрипты пришли — счётчик перезагрузки (bare() в page.mjs) обнуляем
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
initDialogs()
initLang()
initBar()
initCatalog()
initCoffee()
initSalons()
initHero(S)
initWorks(S)
initReveal()
// Второй заход и обновление страницы — из памяти браузера, без ожидания сети (sw.js)
if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => setTimeout(() => navigator.serviceWorker.register('sw.js').catch(() => {}), 1500))
