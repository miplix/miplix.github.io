// «Меню»: всё про цены. Фото сбоку, прайс с примером на каждый объём.
export const color = '#ffffff', first = 'h3'
export const body = (k) => `<div class="split"><figure class="face"><img src="img/h3.webp" alt=""></figure><main>
<header><b>Make Me Lashes</b>${k.langs}</header>
<h1>${k.what}</h1><p class="sub">${k.t(k.s.address)}. ${k.t([`Каждый день ${k.s.hours.from}:00 – ${k.s.hours.to}:00.`, `Every day ${k.s.hours.from}:00 – ${k.s.hours.to}:00.`, `ყოველდღე ${k.s.hours.from}:00 – ${k.s.hours.to}:00.`])}</p>
<div class="acts">${k.wa('btn-main')}${k.book()}</div>
<section><h2>${k.volumeTitle}</h2><p class="hint">${k.hint}</p>${k.volume(true)}<p class="note">${k.t(k.s.prices.refill)}</p></section>
${k.s.prices.groups.map((g, i) => `<section><h2>${k.t(g.name)}</h2>${k.group(i)}</section>`).join('')}
<section><h2>${k.t(['Отзывы', 'Reviews', 'შეფასებები'])}</h2>${k.score}${k.voices}</section>
<section><h2>${k.t(['Как нас найти', 'Find us', 'როგორ მოგვაგნოთ'])}</h2>${k.place}</section></main></div>${k.bar}`
