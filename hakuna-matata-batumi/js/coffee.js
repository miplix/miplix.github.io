// Чашка кофе: рисунок и раздел на странице
import { X } from './texts.js?v=14'
import { t, onLang } from './i18n.js?v=14'
import { choice, choose, onChoice } from './choice.js?v=14'

let n = 0
// Кофе поднимается в чашке, на пенке появляется лапка, идёт пар. Пустая чашка — без класса full
export const cup = () => {
  const id = `cup${++n}`
  return `<svg class="cup" viewBox="0 0 240 230" aria-hidden="true"><defs><clipPath id="${id}"><ellipse cx="112" cy="104" rx="64" ry="17"/></clipPath></defs>
<g class="steam" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M84 76c-12-14 12-22 0-38s8-20 2-32"/><path d="M112 72c-12-14 12-22 0-38s8-20 2-32"/><path d="M140 76c-12-14 12-22 0-38s8-20 2-32"/></g>
<ellipse cx="112" cy="206" rx="98" ry="17" fill="#b9c6dc"/><ellipse cx="112" cy="202" rx="98" ry="17" fill="#eef2f9"/><ellipse cx="112" cy="201" rx="58" ry="9" fill="#cdd8ea"/>
<path d="M178 122c34-10 44 12 34 30-8 15-28 22-48 20" fill="none" stroke="#dde5f2" stroke-width="13" stroke-linecap="round"/>
<path d="M40 104c0 58 24 98 72 98s72-40 72-98z" fill="#f6f8fc"/><path d="M148 190c24-16 36-48 36-86h-18c0 36-6 66-18 86z" fill="#dbe3f0"/>
<ellipse cx="112" cy="104" rx="72" ry="21" fill="#fff"/><ellipse cx="112" cy="104" rx="64" ry="17" fill="#c5d0e3"/>
<g clip-path="url(#${id})"><g class="brew"><ellipse cx="112" cy="109" rx="66" ry="18" fill="#4b2c1c"/><ellipse cx="112" cy="110" rx="59" ry="14.500" fill="#7a4a2d"/>
<g class="paw" fill="#f3e2c9"><ellipse cx="112" cy="114" rx="15" ry="5.500"/><ellipse cx="89" cy="109" rx="6.500" ry="3"/><ellipse cx="102" cy="104" rx="6.500" ry="3"/><ellipse cx="122" cy="104" rx="6.500" ry="3"/><ellipse cx="135" cy="109" rx="6.500" ry="3"/></g></g></g></svg>`
}

export function initCoffee() {
  const box = document.querySelector('.coffee'), btn = box.querySelector('.coffee-add')
  box.querySelector('.coffee-cup').innerHTML = cup()
  const draw = () => {
    box.classList.toggle('full', choice.coffee); btn.setAttribute('aria-pressed', choice.coffee)
    btn.textContent = t(X[choice.coffee ? 'coffeeOn' : 'coffeeAdd'])
  }
  btn.addEventListener('click', () => choose({ coffee: !choice.coffee }))
  onChoice(draw); onLang(draw)
}
