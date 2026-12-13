// Разметка страницы. Любой текст — тройка [ru, en, ka] через t(). Нет данных в content.mjs — нет блока на странице.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const icon = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.9 5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.200 0-.300 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.100-.7.300-.800.900-1 1.900-.500 3.200a10.600 10.600 0 0 0 4.100 4.300c1.500.7 2.200.8 2.900.7.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200 0-.1-.200-.200-.500-.300Z"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
}

export function page(s, a) {
  const T = []
  const L = Math.max(0, ['ru', 'en', 'ka'].indexOf(s.share || 'ru')) // HTML сразу на языке сообщения — без мигания русского
  const add = (x) => { const k = JSON.stringify(x); let i = T.findIndex((y) => JSON.stringify(y) === k); if (i < 0) i = T.push(x) - 1; return i }
  const t = (x) => `<span data-t="${add(x)}">${esc(x[L])}</span>`
  const aria = (x) => `data-ta="${add(x)}" aria-label="${esc(x[L])}"`
  const items = {}
  const masters = s.masters || [], kinds = s.filters || masters // работы делятся по мастерам, а у одного мастера — по услугам
  const names = Object.fromEntries(kinds.map((m) => [m.id, m.name])), artist = !s.filters
  const prices = s.prices || {}, vol = prices.volume, st = s.studio
  const wa = (cls, x) => `<a class="btn ${cls}" data-wa href="https://wa.me/${s.whatsapp}" target="_blank" rel="noopener">${icon.wa}${t(x)}</a>`
  const ext = 'target="_blank" rel="noopener"'

  const book = s.booking ? `<a class="btn btn-line" href="${s.booking}" ${ext}>${t(['Онлайн-запись', 'Book online', 'ონლაინ ჩაწერა'])}</a>` : ''

  const hero = `
<header class="top"><a href="#top">${s.word ? `<b class="word">${esc(s.word)}</b>` : `<img src="img/logo.webp" width="676" height="305" alt="${esc(s.name)}">`}</a>
<div class="langs" role="group" aria-label="Language">${[['ru', 'RU'], ['en', 'EN'], ['ka', 'ქართ']].map(([c, n]) => `<button data-lang="${c}" lang="${c}" aria-pressed="${c === (s.share || 'ru')}">${n}</button>`).join('')}</div></header>
<main id="top"><section class="hero"><div>
<h1>${[0, 1, 2].map((i) => `<span><b class="${i === 1 ? 'fire' : ''}" style="--i:${i}" data-t="${add(s.headline.map((h) => h[i]))}">${s.headline[L][i]}</b></span> `).join('')}</h1>
<p class="lead">${t(s.lead)}</p>
<div class="acts">${wa('btn-main', ['Написать в WhatsApp', 'Message on WhatsApp', 'მოგვწერეთ WhatsApp-ში'])}${book || `<a class="btn btn-line" href="#${prices.groups ? 'price' : 'works'}">${t(prices.groups ? (prices.title || ['Услуги и цены', 'Services and prices', 'სერვისები და ფასები']) : (s.worksBtn || ['Смотреть работы', 'See the work', 'ნამუშევრები']))}</a>`}</div></div>
<div class="looks">${s.looks.map((l, i) => `<div class="shot${i ? '' : ' on first'}"><img src="img/${l.img}.webp" alt="" style="object-position:${l.at}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></div>`).join('')}
<p class="looks-cap"></p><div class="looks-dots">${s.looks.map((l, i) => `<button ${aria([`Работа ${i + 1}`, `Look ${i + 1}`, `ნამუშევარი ${i + 1}`])}></button>`).join('')}</div></div></section>`

  const volume = !vol ? '' : `
<section class="volume paper"><h2 class="rise">${t(['Выберите объём', 'Choose your volume', 'აირჩიეთ მოცულობა'])}</h2>
<div class="vol-stage">${vol.map((l, i) => `<img src="img/v${i}.webp" width="1200" height="900" loading="lazy" alt="" draggable="false">`).join('')}<i></i></div>
<div class="vol-body"><p class="vol-name"></p><p class="vol-gel"></p><p class="vol-min"></p><div class="vol-acts"><button class="btn vol-pick" aria-pressed="false"></button>${wa('btn-main vol-book', ['Записаться', 'Book now', 'ჩაწერა'])}</div>
<p class="vol-note"><span class="vol-work"></span><a class="vol-post" ${ext}>${t(['Пост в Instagram', 'Instagram post', 'პოსტი Instagram-ზე'])}</a></p></div>
<div class="vol-range"><input type="range" min="0" max="${vol.length - 1}" step="0.01" value="0" ${aria(['Объём ресниц', 'Lash volume', 'წამწამების მოცულობა'])}>
<div class="vol-steps" style="--n:${vol.length}">${vol.map((l, i) => `<button class="vol-step" aria-pressed="false"><img src="img/v${i}-s.webp" width="200" height="150" loading="lazy" alt="">${t(l.short)}</button>`).join('')}</div></div></section>`

  const share = ['ru', 'en', 'ka'].indexOf(s.share || 'ru') // язык превью ссылки — тот же, что у сообщения
  const price = !prices.groups ? '' : `
<section class="price paper" id="price"><h2 class="rise">${t((prices.title || ['Услуги и цены', 'Services and prices', 'სერვისები და ფასები']))}</h2>
<div class="groups" style="--n:${Math.min(3, prices.groups.length)}">${prices.groups.map((g, gi) => `<div class="rise" style="--i:${gi}"><h3>${t(g.name)}</h3><ul>${g.items.map(([gel, from, min, name, full], i) => {
    const id = `g${gi}-${i}`; items[id] = { gel, from, name: full || name }
    const p = from ? [`от ${gel} ₾`, `from ${gel} ₾`, `${gel} ₾-დან`] : [`${gel} ₾`, `${gel} ₾`, `${gel} ₾`]
    const h = Math.floor(min / 60), m = min % 60
    const d = [['ч', 'мин'], ['h', 'min'], ['სთ', 'წთ']].map((u) => [h && `${h} ${u[0]}`, m && `${m} ${u[1]}`].filter(Boolean).join(' '))
    return `<li><button class="row" data-item="${id}" aria-pressed="false"><i></i>${t(name)}<b>${t(p)}</b>${min ? `<small>${t(d)}</small>` : ''}</button></li>`
  }).join('')}</ul></div>`).join('')}</div>${prices.refill ? `<p class="refill rise">${t(prices.refill)}</p>` : ''}</section>`

  const tiles = []
  const order = Object.entries(s.works), max = Math.max(...order.map(([, w]) => w.length))
  for (let i = 0; i < max; i++) for (const [m, w] of order) if (w[i] !== undefined) tiles.push([m, w[i]])
  // крупный каждый девятый, а при нечётном числе мелких и последний: лента кончается ровно
  const odd = (tiles.length - Math.ceil(tiles.length / 9)) % 2
  const big = (i) => i % 9 === 0 || (odd && i === tiles.length - 1)
  const works = `
<section class="works" id="works"><div class="head"><h2 class="rise">${t(s.worksTitle || ['Работы мастеров', 'Work by our artists', 'ოსტატების ნამუშევრები'])}</h2>
<div class="chips"${kinds.length < 2 ? ' hidden' : ''}><button class="chip" data-by="all" aria-pressed="true">${t(['Все', 'All', 'ყველა'])}</button>${kinds.map((m) => `<button class="chip" data-by="${m.id}" aria-pressed="false">${t(m.name)}</button>`).join('')}</div></div>
<div class="strip">${tiles.map(([m, n], i) => `<button class="tile lid${big(i) ? ' big' : ''}" data-m="${m}" data-img="w${n}" style="--i:${i % 6}" ${aria(names[m] || ['Работа', 'Work', 'ნამუშევარი'])}><img src="img/w${n}${big(i) ? '-b' : '-s'}.webp" loading="lazy" alt=""></button>`).join('')}</div>
</section>
<dialog class="zoom"><img alt=""><p></p><div><button class="round" data-step="-1" ${aria(['Назад', 'Back', 'უკან'])}>${icon.left}</button><button class="round" ${aria(['Закрыть', 'Close', 'დახურვა'])}>${icon.x}</button><button class="round" data-step="1" ${aria(['Вперёд', 'Next', 'წინ'])}>${icon.right}</button></div></dialog>`

  const team = !masters.length ? '' : `
<section class="masters" style="padding-top:0"><h2 class="rise">${t(['К кому записаться', 'Meet the artists', 'ჩვენი ოსტატები'])}</h2><div class="team" style="--n:${Math.min(4, masters.length)}">${masters.map((m, i) => `<article class="rise" style="--i:${i}"><figure class="lid" style="--i:${i}"><img src="img/${m.img}.webp" loading="lazy" alt=""></figure>
<h3>${t(m.name)}</h3><p>${t(m.role)}</p>${m.exp ? `<p class="exp">${t(m.exp)}</p>` : ''}${m.text ? `<p>${t(m.text)}</p>` : ''}${s.works[m.id] ? `<a href="#works" data-works="${m.id}">${t(['Смотреть работы', 'See the work', 'ნამუშევრები'])}</a>` : ''}</article>`).join('')}</div></section>`

  const me = s.about
  const about = !me ? '' : `
<section class="about"><figure class="lid"><img src="img/${me.img}.webp" loading="lazy" alt="" style="object-position:${me.at || '50% 30%'}"></figure><div><h2 class="rise">${t(me.title)}</h2>${me.text.map((x, i) => `<p class="rise" style="--i:${i + 1}">${t(x)}</p>`).join('')}${me.sign ? `<p class="exp rise">${t(me.sign)}</p>` : ''}</div></section>`

  const date = (d) => ['ru-RU', 'en-GB', 'ka-GE'].map((l) => new Intl.DateTimeFormat(l, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d)))
  const rate = s.rating
  const voices = !s.reviews ? '' : `
<section class="paper"><div class="head"><h2 class="rise">${t(['Отзывы', 'Reviews', 'შეფასებები'])}</h2>${!rate ? '' : `<div class="score rise"><b>${rate.value}</b><a href="${rate.url}" ${ext}>${t(rate.label || [`${rate.votes} оценок и ${rate.reviews} отзывов на DIKIDI`, `${rate.votes} ratings and ${rate.reviews} reviews on DIKIDI`, `${rate.votes} შეფასება და ${rate.reviews} გამოხმაურება DIKIDI-ზე`])}</a></div>`}</div>
<ul class="voices">${s.reviews.map((r, i) => `<li class="rise" style="--i:${i % 3}"><blockquote>${t(r.text)}</blockquote><footer>${[r.who && t(r.who), r.date && t(date(r.date))].filter(Boolean).join(', ')}${r.by ? `<br>${t(['Мастер', 'Artist', 'ოსტატი'])}: ${t(names[r.by])}` : ''}<span class="trans"><br>${t(['', 'Translated from Russian', 'ნათარგმნია რუსულიდან'])}</span></footer></li>`).join('')}</ul></section>`

  const studio = !st ? '' : `
<section class="studio">${st.quote ? `<blockquote class="rise">${t(st.quote.map((q, i) => [`«${q}»`, `“${q}”`, `„${q}“`][i]))}</blockquote>` : `<h2 class="rise">${t(st.title)}</h2>`}
<div class="rooms n${st.photos.length}">${st.photos.map((p, i) => `<figure class="lid" style="--i:${i}"><img src="img/${p}.webp" loading="lazy" alt=""></figure>`).join('')}</div>
${st.facts ? `<ul class="facts">${st.facts.map((f, i) => `<li class="rise" style="--i:${i}">${t(f)}</li>`).join('')}</ul>` : ''}</section>`

  const { lat, lng } = s.geo, dx = 0.006, dy = 0.003
  const contact = `
<section class="contact"><div><h2 class="rise">${t(s.contactTitle || ['Записаться', 'Book a visit', 'ჩაწერა'])}</h2><dl>
<div><dt>${t(['Адрес', 'Address', 'მისამართი'])}</dt><dd><a href="${s.maps}" ${ext}>${t(s.address)}</a></dd></div>
${!s.hours ? '' : `<div><dt>${t(['Каждый день', 'Every day', 'ყოველდღე'])}</dt><dd>${s.hours.from}:00 – ${s.hours.to}:00<br><span class="now"></span></dd></div>
`}<div><dt>${t(['Телефон и WhatsApp', 'Phone and WhatsApp', 'ტელეფონი და WhatsApp'])}</dt><dd><a href="tel:+${s.whatsapp}">${s.phone}</a></dd></div>
${!s.instagram ? '' : `<div><dt>Instagram</dt><dd><a href="${s.instagram}" ${ext}>${s.instagramName}</a></dd></div>`}</dl>
<div class="acts">${wa('btn-main', ['Написать в WhatsApp', 'Message on WhatsApp', 'მოგვწერეთ WhatsApp-ში'])}${book}</div></div>
<div class="map"><iframe ${aria(['Карта', 'Map', 'რუკა'])} data-src="https://www.openstreetmap.org/export/embed.html?bbox=${lng - dx}%2C${lat - dy}%2C${lng + dx}%2C${lat + dy}&amp;layer=mapnik&amp;marker=${lat}%2C${lng}"></iframe></div></section></main>`

  const foot = `
<footer class="demo"><p><span class="tag">${t(['Демо', 'Demo', 'დემო'])}</span><b>${t(['Сайт сделала команда YupLand.', 'Website by the YupLand team.', 'საიტი შექმნა გუნდმა YupLand.'])}</b> ${t(s.sources || ['Это пример, а не официальный сайт студии. Тексты, цены и фото взяты из её открытых профилей в DIKIDI и Instagram.', 'This is a sample, not the studio’s official website. Texts, prices and photos come from its public DIKIDI and Instagram profiles.', 'ეს ნიმუშია და არა სტუდიის ოფიციალური საიტი. ტექსტები, ფასები და ფოტოები აღებულია მისი საჯარო პროფილებიდან DIKIDI-სა და Instagram-ზე.'])}</p>
<div><a class="btn btn-line" href="${a.page}">${t(['Наши работы', 'Our work', 'ჩვენი ნამუშევრები'])}</a><a class="btn btn-line" href="${a.telegram}" ${ext}>Telegram</a></div></footer>
<div class="bar"><button class="bar-clear" ${aria(['Очистить выбор', 'Clear selection', 'არჩევანის გასუფთავება'])}>${icon.x}</button><span class="bar-sum"></span>${wa('btn-main', s.cta || ['Записаться', 'Book now', 'ჩაწერა'])}</div>`

  const data = { whatsapp: s.whatsapp, hello: s.hello, looks: s.looks, masters: names, artist, theme: s.theme, levels: vol, items, hours: s.hours }
  const c = s.theme
  return `<!doctype html>
<html lang="${s.share || 'ru'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(s.title[L])}</title><meta name="description" content="${esc(s.lead[L])}"><meta name="robots" content="noindex"><meta name="theme-color" content="${c.bg}">
<meta property="og:title" content="${esc(s.title[share])}"><meta property="og:description" content="${esc(s.lead[share])}"><meta property="og:image" content="${a.page}${s.slug}/img/og.jpg">
<link rel="icon" href="img/icon.png"><link rel="stylesheet" href="style.css" onerror="var n=+(this.dataset.n||0),l=this.cloneNode();if(n<3){l.dataset.n=n+1;l.href=this.href.split('?')[0]+'?again='+Date.now();setTimeout(function(t){t.after(l)},1500*(n+1),this)}"><link rel="preload" as="image" href="img/${s.looks[0].img}.webp">
<style>:root{--bg:${c.bg};--ink:${c.ink};--mute:${c.mute};--accent:${c.accent};--tip:${c.accentTip};--paper:${c.paper};--paper-ink:${c.paperInk}}</style>
<script>document.documentElement.classList.add('js')
function bare(){try{if(!sessionStorage.again){sessionStorage.again=1;return location.reload()}}catch(e){}document.documentElement.classList.remove('js');document.querySelectorAll('iframe[data-src]').forEach(function(f){f.src=f.dataset.src})}</script></head><body>${hero}${volume}${price}${works}${about}${team}${voices}${studio}${contact}${foot}
<script>window.LANG0=${JSON.stringify(s.share || 'ru')};window.TITLE=${JSON.stringify(s.title)};window.T=${JSON.stringify(T)};window.SITE=${JSON.stringify(data)}</script>
<script type="module" src="js/main.js" onerror="bare()"></script></body></html>`
}
