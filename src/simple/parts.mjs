// Общие куски простых вариантов: тексты тройками [ru, en, ka], данные — из content.mjs студии.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
export const ext = 'target="_blank" rel="noopener"'
const line = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
export const icon = {
  wa: line('<path d="M3.6 20.4 5 16.2a8.4 8.4 0 1 1 3.2 3z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l.8-1.700-2-1-.9.900a5 5 0 0 1-2.600-2.600l.9-.9-1-2z" fill="currentColor" stroke="none"/>'),
  cal: line('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>'),
  pin: line('<path d="M12 21s7-6.200 7-11a7 7 0 1 0-14 0c0 4.800 7 11 7 11Z"/><circle cx="12" cy="10" r="2.500"/>'),
  ig: line('<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.600"/><path d="M16.800 7.200h.01"/>'),
}

export function kit(s, a) {
  const T = []
  const add = (x) => { const k = JSON.stringify(x); const i = T.findIndex((y) => JSON.stringify(y) === k); return i < 0 ? T.push(x) - 1 : i }
  const t = (x) => `<span data-t="${add(x)}">${esc(x[0])}</span>`
  const aria = (x) => `data-ta="${add(x)}" aria-label="${esc(x[0])}"`
  const name = Object.fromEntries(s.masters.map((m) => [m.id, m.name]))
  const items = {}
  const cost = (gel, from) => t(from ? [`от ${gel} ₾`, `from ${gel} ₾`, `${gel} ₾-დან`] : [`${gel} ₾`, `${gel} ₾`, `${gel} ₾`])
  const dur = (min) => { const h = Math.floor(min / 60), m = min % 60; return t([['ч', 'мин'], ['h', 'min'], ['სთ', 'წთ']].map((u) => [h && `${h} ${u[0]}`, m && `${m} ${u[1]}`].filter(Boolean).join(' '))) }
  const by = t(['Мастер', 'Artist', 'ოსტატი'])

  const wa = (cls = '', x = ['Написать в WhatsApp', 'Message on WhatsApp', 'მოგვწერეთ WhatsApp-ში'], who = '') =>
    `<a class="btn ${cls}" data-wa="${who}" href="https://wa.me/${s.whatsapp}" ${ext}>${icon.wa}${t(x)}</a>`
  const book = (cls = '') => `<a class="btn ${cls}" href="${s.booking}" ${ext}>${icon.cal}${t(['Онлайн-запись', 'Book online', 'ონლაინ ჩაწერა'])}</a>`
  const langs = `<div class="langs" role="group" aria-label="Language">${[['ru', 'RU'], ['en', 'EN'], ['ka', 'ქართ']].map(([c, n]) => `<button data-lang="${c}" lang="${c}" aria-pressed="false">${n}</button>`).join('')}</div>`
  const what = t(['Ресницы и брови в Батуми', 'Lashes and brows in Batumi', 'წამწამები და წარბები ბათუმში'])

  // строка прайса — кнопка: выбранное само попадает в сообщение
  const row = (id, gel, from, min, title, img) => {
    items[id] = { gel, from, name: title }
    return `<li><button class="row" data-item="${id}" aria-pressed="false">${img ? `<img src="img/${img}.webp" width="200" height="150" loading="lazy" alt="">` : ''}<span class="row-name">${t(title)}<small>${dur(min)}</small></span><b>${cost(gel, from)}</b></button></li>`
  }
  const volume = (pics) => `<ul class="rows">${s.prices.volume.map((l, i) => row('vol' + i, l.gel, 1, l.min, l.name, pics && `v${i}-s`)).join('')}</ul>`
  const group = (g) => `<ul class="rows">${s.prices.groups[g].items.map(([gel, from, min, n], i) => row(`g${g}-${i}`, gel, from, min, n)).join('')}</ul>`
  const volumeTitle = t(['Наращивание по объёму', 'Extensions by volume', 'დაგრძელება მოცულობის მიხედვით'])
  const hint = t(['Отметьте услуги, они попадут в сообщение.', 'Tick the services and they go into your message.', 'მონიშნეთ სერვისები და ისინი შეტყობინებაში ჩაიწერება.'])

  const date = (d) => ['ru-RU', 'en-GB', 'ka-GE'].map((l) => new Intl.DateTimeFormat(l, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d)))
  const score = `<a class="score" href="${s.rating.url}" ${ext}><b>${s.rating.value}</b> ${t([`${s.rating.votes} оценок на DIKIDI`, `${s.rating.votes} ratings on DIKIDI`, `${s.rating.votes} შეფასება DIKIDI-ზე`])}</a>`
  // три самых коротких отзыва: целиком, без обрезки
  const voices = `<ul class="voices">${[...s.reviews].sort((x, y) => x.text[0].length - y.text[0].length).slice(0, 3).map((r) => `<li><blockquote>${t(r.text)}</blockquote><p>${t(r.who)}, ${t(date(r.date))}<br>${by}: ${t(name[r.by])}<span class="trans"> ${t(['', 'Translated from Russian.', 'ნათარგმნია რუსულიდან.'])}</span></p></li>`).join('')}</ul>`
  const place = `<dl class="place"><div><dt>${t(['Адрес', 'Address', 'მისამართი'])}</dt><dd><a href="${s.maps}" ${ext}>${t(s.address)}</a></dd></div>
<div><dt>${t(['Каждый день', 'Every day', 'ყოველდღე'])}</dt><dd>${s.hours.from}:00 – ${s.hours.to}:00<br><span class="now"></span></dd></div>
<div><dt>${t(['Телефон', 'Phone', 'ტელეფონი'])}</dt><dd><a href="tel:+${s.whatsapp}">${s.phone}</a></dd></div>
<div><dt>Instagram</dt><dd><a href="${s.instagram}" ${ext}>${s.instagramName}</a></dd></div></dl>`
  const foot = `<footer class="demo"><p><b>${t(['Демо.', 'Demo.', 'დემო.'])} ${t(['Сайт сделала команда YupLand.', 'Website by the YupLand team.', 'საიტი შექმნა გუნდმა YupLand.'])}</b> ${t(['Это пример, а не официальный сайт студии. Тексты, цены и фото взяты из её открытых профилей в DIKIDI и Instagram.', 'This is a sample, not the studio’s official website. Texts, prices and photos come from its public DIKIDI and Instagram profiles.', 'ეს ნიმუშია და არა სტუდიის ოფიციალური საიტი. ტექსტები, ფასები და ფოტოები აღებულია მისი საჯარო პროფილებიდან DIKIDI-სა და Instagram-ზე.'])}</p><p><a href="${a.page}">${t(['Наши работы', 'Our work', 'ჩვენი ნამუშევრები'])}</a><a href="${a.telegram}" ${ext}>Telegram</a></p></footer>`
  const bar = `<div class="bar"><span class="bar-sum"></span>${wa('btn-main', ['Записаться', 'Book now', 'ჩაწერა'])}</div>`

  const html = (slug, color, body, first) => `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(s.title[0])}</title><meta name="description" content="${esc(s.lead[0])}"><meta name="robots" content="noindex"><meta name="theme-color" content="${color}">
<meta property="og:title" content="${esc(s.title[0])}"><meta property="og:description" content="${esc(s.lead[0])}"><meta property="og:image" content="${a.page}${slug}/img/og.jpg">
<link rel="icon" href="img/icon.png"><link rel="preload" as="image" href="img/${first}.webp"><link rel="stylesheet" href="style.css"></head><body>${body}${foot}
<script>window.TITLE=${JSON.stringify(s.title)};window.T=${JSON.stringify(T)};window.SITE=${JSON.stringify({ whatsapp: s.whatsapp, items, hours: s.hours, masters: name })}</script>
<script type="module" src="js/main.js"></script></body></html>`
  return { s, t, aria, name, by, wa, book, langs, what, volume, group, volumeTitle, hint, score, voices, place, bar, html }
}
