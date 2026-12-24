// Плавающая кнопка «Записаться» и ссылки WhatsApp
import { t, onLang } from './i18n.js?v=14'

export function initBar() {
  const S = window.SITE, bar = document.querySelector('.bar'), seen = new Map()
  const show = () => bar.classList.toggle('show', ![...seen.values()].some(Boolean))
  // на первом экране, в каталоге и в контактах кнопка не нужна: там есть своя
  const io = new IntersectionObserver((es) => { es.forEach((e) => seen.set(e.target, e.isIntersecting)); show() }, { rootMargin: '-15% 0px' })
  document.querySelectorAll('.hero, .catalog, .contact').forEach((e) => io.observe(e))
  onLang(() => document.querySelectorAll('[data-wa]').forEach((a) => { a.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t(S.hello))}` }))
}
