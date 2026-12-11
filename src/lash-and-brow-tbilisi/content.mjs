// Источник: Instagram @lash_and_brow_tbilisi (описание, прайс с 1 декабря, подписи и её ролики) и карточка Google Карт, снято 11.12.2026.
// Правило: нет в источнике — нет на сайте. Картинки из сети, которые есть в её ленте, не берём. Тексты: [ru, en, ka].
const p = (gel, ru, en, ka) => [gel, 0, 0, [ru, en, ka]]
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Lash+and+Brow+Tbilisi+Atoneli+23'

export default {
  slug: 'lash-and-brow-tbilisi',
  name: 'Lash and Brow Tbilisi',
  word: 'Lash and Brow',
  theme: { bg: '#10130f', ink: '#edf0e8', mute: '#a2aa99', accent: '#b9cf9f', accentTip: '#e0efcd', paper: '#dfe5d3', paperInk: '#181c15' },
  title: ['Lash and Brow — ресницы и брови в Тбилиси', 'Lash and Brow — lashes and brows in Tbilisi', 'Lash and Brow — წამწამები და წარბები თბილისში'],
  whatsapp: '995551003378',
  phone: '+995 551 00 33 78',
  instagram: 'https://www.instagram.com/lash_and_brow_tbilisi',
  instagramName: '@lash_and_brow_tbilisi',
  geo: { lat: 41.6991529, lng: 44.8029105 },
  maps: MAPS,
  headline: [['Ресницы', 'дорого и', 'естественно'], ['Lashes,', 'refined and', 'natural'], ['წამწამები', 'ძვირფასად და', 'ბუნებრივად']],
  lead: ['Наращивание и ламинирование ресниц, коррекция и окрашивание бровей. Тбилиси, ул. Атонели, 23.', 'Lash extensions and lamination, brow shaping and tint. 23 Atoneli St, Tbilisi.', 'წამწამების დაგრძელება და ლამინირება, წარბების კორექცია და შეღებვა. თბილისი, ათონელის ქ. 23.'],
  looks: [
    { img: 'h0', at: '50% 50%' }, { img: 'h1', at: '50% 50%' }, { img: 'h2', at: '50% 50%' }, { img: 'h3', at: '30% 45%' }, { img: 'h4', at: '50% 35%' },
  ],
  prices: {
    groups: [
      { name: ['Ресницы', 'Lashes', 'წამწამები'], items: [
        p(120, 'Классика 1D', 'Classic 1D', 'კლასიკა 1D'),
        p(130, 'Объём 2D', '2D volume', 'მოცულობა 2D'),
        p(140, 'Объём 3D', '3D volume', 'მოცულობა 3D'),
        p(100, 'Коррекция ресниц или уголки', 'Lash refill or corners', 'წამწამების კორექცია ან კუთხეები'),
        p(100, 'Нижние ресницы', 'Lower lash extensions', 'ქვედა წამწამების დაგრძელება'),
        p(120, 'Ламинирование ресниц', 'Lash lamination', 'წამწამების ლამინირება'),
        p(30, 'Окрашивание ресниц', 'Lash tint', 'წამწამების შეღებვა'),
      ] },
      { name: ['Брови', 'Brows', 'წარბები'], items: [
        p(120, 'Ламинирование бровей', 'Brow lamination', 'წარბების ლამინირება'),
        p(50, 'Коррекция бровей', 'Brow shaping', 'წარბების კორექცია'),
        p(50, 'Окрашивание бровей', 'Brow tint', 'წარბების შეღებვა'),
      ] },
      { name: ['Вместе выгоднее', 'Better together', 'ერთად უფრო ხელსაყრელია'], items: [
        p(70, 'Коррекция и окрашивание бровей', 'Brow shaping and tint', 'წარბების კორექცია და შეღებვა'),
        p(200, 'Ламинирование ресниц и бровей', 'Lash and brow lamination', 'წამწამებისა და წარბების ლამინირება'),
        p(180, 'Любое наращивание, коррекция и окрашивание бровей', 'Any lash extensions, brow shaping and tint', 'ნებისმიერი დაგრძელება, წარბების კორექცია და შეღებვა'),
      ] },
    ],
    refill: ['Без доплаты: снятие ресниц, цветные ресницы, сложные эффекты и моделирование.', 'No extra charge: removal, coloured lashes, complex effects and modelling.', 'დამატებითი გადახდის გარეშე: მოხსნა, ფერადი წამწამები, რთული ეფექტები და მოდელირება.'],
  },
  filters: [
    { id: 'lash', name: ['Наращивание', 'Extensions', 'დაგრძელება'] },
    { id: 'lami', name: ['Ламинирование', 'Lamination', 'ლამინირება'] },
    { id: 'both', name: ['Ресницы и брови', 'Lashes and brows', 'წამწამები და წარბები'] },
  ],
  worksTitle: ['Работы', 'Work', 'ნამუშევრები'],
  works: { lash: [0, 2, 4, 5, 3, 6, 8, 7, 13], lami: [9, 10, 11], both: [1, 12, 14] },
  about: {
    img: 'me', at: '20% 45%',
    title: ['Красота — это уместность', 'Beauty is what suits you', 'სილამაზე შესაფერისობაა'],
    text: [
      ['Когда ресницы не живут отдельной жизнью, а аккуратно дополняют лицо и образ женщины.', 'When lashes don’t live a life of their own but gently complete a woman’s face and style.', 'როცა წამწამები ცალკე კი არ ცხოვრობენ, არამედ ნაზად ავსებენ ქალის სახესა და იერს.'],
      ['Я не работаю с эффектами ради эффекта. Мне важно, чтобы результат выглядел естественно, спокойно и дорого, даже если это объём.', 'I don’t do effects for the sake of effect. I want the result to look natural, calm and refined, even when it’s volume.', 'ეფექტს ეფექტისთვის არ ვქმნი. ჩემთვის მნიშვნელოვანია, რომ შედეგი ბუნებრივი, მშვიდი და ძვირფასი ჩანდეს, მაშინაც კი, როცა ეს მოცულობაა.'],
    ],
  },
  studio: {
    quote: ['Если замечают взгляд — значит, всё сделано правильно', 'If people notice your eyes, it was done right', 'თუ მზერას ამჩნევენ — ესე იგი, ყველაფერი სწორად გაკეთდა'],
    photos: ['s0', 's1', 's2'],
    facts: [
      ['Оценка 4,9 на Google Картах', 'Rated 4.9 on Google Maps', 'შეფასება 4,9 Google Maps-ზე'],
      ['Объём, изгиб и длина подбираются под вас', 'Volume, curl and length matched to you', 'მოცულობა, მოხრა და სიგრძე თქვენზეა მორგებული'],
      ['Расслабляющая атмосфера: можно заснуть', 'A relaxing atmosphere: feel free to doze off', 'მშვიდი გარემო: შეგიძლიათ ჩაიძინოთ'],
    ],
  },
  sources: ['Это пример, а не официальный сайт студии. Тексты, цены и фото взяты из её открытого профиля в Instagram.', 'This is a sample, not the studio’s official website. Texts, prices and photos come from its public Instagram profile.', 'ეს ნიმუშია და არა სტუდიის ოფიციალური საიტი. ტექსტები, ფასები და ფოტოები აღებულია მისი საჯარო Instagram-პროფილიდან.'],
  address: ['Тбилиси, ул. Атонели, 23', '23 Atoneli St, Tbilisi', 'თბილისი, ათონელის ქ. 23'],
}
