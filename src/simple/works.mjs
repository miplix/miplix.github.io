// «Работы»: сначала портфолио, потом мастер и цена. Фильтр по мастеру, запись к конкретному человеку.
export const color = '#dfe6ea', first = 'w7'
export const body = (k) => { const { s, t } = k; const tiles = [], lists = Object.entries(s.works)
  for (let i = 0; i < 3; i++) for (const [m, w] of lists) tiles.push([m, w[i]])
  return `<header><b>Make Me Lashes</b>${k.langs}</header><main>
<section class="top"><h1>${k.what}</h1><div><p>${t(s.address)}</p><p class="now"></p><div class="acts">${k.wa('btn-main')}${k.book()}</div></div></section>
<section class="works"><div class="chips"><button class="chip" data-by="all" aria-pressed="true">${t(['Все работы', 'All work', 'ყველა'])}</button>${s.masters.map((m) => `<button class="chip" data-by="${m.id}" aria-pressed="false">${t(m.name)}</button>`).join('')}</div>
<div class="grid">${tiles.map(([m, w], i) => `<figure data-m="${m}"><img src="img/w${w}.webp" width="786" height="788" ${i > 3 ? 'loading="lazy"' : ''} alt=""><figcaption>${t(k.name[m])}</figcaption></figure>`).join('')}</div></section>
<section><h2>${t(['Мастера', 'Artists', 'ოსტატები'])}</h2><div class="team">${s.masters.map((m) => `<article><img src="img/${m.img}.webp" loading="lazy" alt=""><h3>${t(m.name)}</h3><p>${t(m.role)}. ${t(m.exp)}</p>${k.wa('', ['Записаться', 'Book', 'ჩაწერა'], m.id)}</article>`).join('')}</div></section>
<section class="cost"><h2>${t(['Цены', 'Prices', 'ფასები'])}</h2><div><h3>${k.volumeTitle}</h3>${k.volume()}<h3>${t(s.prices.groups[0].name)}</h3>${k.group(0)}</div><div>${[1, 2].map((i) => `<h3>${t(s.prices.groups[i].name)}</h3>${k.group(i)}`).join('')}</div><p class="note">${t(s.prices.refill)}</p></section>
<section class="last"><div><h2>${t(['Отзывы', 'Reviews', 'შეფასებები'])}</h2>${k.score}${k.voices}</div><div><h2>${t(['Контакты', 'Contacts', 'კონტაქტი'])}</h2>${k.place.replace(/<br><span class="now"><\/span>/, '')}</div></section></main>${k.bar}` }
