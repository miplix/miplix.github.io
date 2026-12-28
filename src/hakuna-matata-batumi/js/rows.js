// Строка каталога. Первые строки собирает сборка прямо в страницу, поэтому список виден до скриптов
import { t } from './i18n.js'

export const SHORT = 12
export const small = (id) => `img/pets/s/${id}.webp?v=${V}`
export const rows = (list, from = Infinity) => list.map((b, i) => `<li${i >= from ? ` class="peek" style="--i:${Math.min(i - from, 14)}"` : ''}><button data-pet="${b[0]}"><img src="${small(b[0])}" alt="" width="216" height="216" ${i >= SHORT ? 'loading="lazy"' : ''} decoding="async"><span>${t(b[3]).replace(/ (?=[^(]*\))/g, "\u00a0")}</span></button></li>`).join('')
