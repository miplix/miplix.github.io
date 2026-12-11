// «Визитка»: один экран, четыре понятные кнопки. Остальное раскрывается ниже.
import { ext, icon } from './parts.mjs'
export const color = '#f3cfc2', first = 'w12'
const way = (href, ic, label) => `<a class="btn" href="${href}" ${ext}>${ic}${label}</a>`
export const body = (k) => { const { s, t } = k; return `<div class="card"><aside>${k.langs}
<img class="face" src="img/w12.webp" alt="" width="786" height="788"><h1>Make Me Lashes</h1><p>${k.what}</p><p class="now"></p>
<nav>${k.wa('btn-main')}${k.book()}${way(s.maps, icon.pin, t(['Построить маршрут', 'Get directions', 'მარშრუტი']))}${way(s.instagram, icon.ig, 'Instagram')}</nav></aside>
<main><section><h2>${t(['Цены', 'Prices', 'ფასები'])}</h2><p class="hint">${k.hint}</p>
<details open><summary>${k.volumeTitle}</summary>${k.volume()}<p class="note">${t(s.prices.refill)}</p></details>
${s.prices.groups.map((g, i) => `<details><summary>${t(g.name)}</summary>${k.group(i)}</details>`).join('')}</section>
<section><h2>${t(['Работы', 'Our work', 'ნამუშევრები'])}</h2><div class="grid">${['w5', 'w7', 'w16', 'w19', 'w14', 'w3'].map((w) => `<img src="img/${w}.webp" loading="lazy" width="786" height="788" alt="">`).join('')}</div></section>
<section><h2>${t(['Отзывы', 'Reviews', 'შეფასებები'])}</h2>${k.score}${k.voices}</section>
<section><h2>${t(['Контакты', 'Contacts', 'კონტაქტი'])}</h2>${k.place.replace(/<br><span class="now"><\/span>/, '')}</section></main></div>${k.bar}` }
