// Всё содержимое сайта. Источники: DIKIDI 832392 и Instagram @make_me_lashes_studio, снято 11.12.2026.
// Правило: нет в источнике — нет на сайте. Тексты: [ru, en, ka].
import { prices } from './prices.mjs'
import { reviews } from './reviews.mjs'

export default {
  slug: 'make-me-lashes',
  name: 'Make Me Lashes',
  hero: 'lash',
  theme: { bg: '#0f0f0f', ink: '#ecebe8', mute: '#a3a19c', accent: '#e8682c', accentDeep: '#8c2112', accentTip: '#f4b63a', paper: '#e3c8b8', paperInk: '#1b1210' },
  title: ['Make Me Lashes — наращивание ресниц в Батуми', 'Make Me Lashes — eyelash extensions in Batumi', 'Make Me Lashes — წამწამების დაგრძელება ბათუმში'],
  whatsapp: '995599121626',
  phone: '+995 599 121 626',
  booking: 'https://dikidi.net/832392',
  instagram: 'https://www.instagram.com/make_me_lashes_studio',
  instagramName: '@make_me_lashes_studio',
  geo: { lat: 41.648205, lng: 41.641794 },
  maps: 'https://www.google.com/maps/search/?api=1&query=Make+me+lashes+Zubalashvili+10+Batumi',
  hours: { from: 10, to: 20, tz: 'Asia/Tbilisi' }, // все 7 дней одинаково
  headline: [['За', 'огненным', 'взглядом'], ['Come for', 'a fiery', 'gaze'], ['მოდი', 'ცეცხლოვანი', 'მზერისთვის']],
  lead: ['Наращивание и ламинирование ресниц, оформление бровей. Старый Батуми, Зубалашвили, 10.', 'Eyelash extensions, lash lamination and brows. Old Batumi, 10 Zubalashvili St.', 'წამწამების დაგრძელება და ლამინირება, წარბების გაფორმება. ძველი ბათუმი, ზუბალაშვილის 10.'],
  // at — какая часть фото видна в высоком кадре
  // spot: по какой линии ресниц гуляет лупа. h0, h4 — DIKIDI, h1–h3 — посты DT0JLlyiISe, DaaJ03XoPDm, DWlho4tiPow
  looks: [
    { img: 'h0', by: 'dasha', at: '38% 50%', spot: [0.24, 0.42, 0.67, 0.49] },
    { img: 'h1', by: 'marina', at: '42% 75%', spot: [0.34, 0.73, 0.58, 0.56] },
    { img: 'h2', by: 'dina', at: '45% 45%', spot: [0.32, 0.46, 0.56, 0.42] },
    { img: 'h3', by: 'dasha', at: '62% 65%', spot: [0.42, 0.59, 0.77, 0.56] },
    { img: 'h4', by: 'dina', at: '48% 50%', spot: [0.41, 0.51, 0.67, 0.41] },
  ],
  prices,
  masters: [
    { id: 'marina', img: 'm-marina', name: ['Марина', 'Marina', 'მარინა'], role: ['Ресницы и брови', 'Lashes and brows', 'წამწამები და წარბები'], exp: ['Опыт 10 лет', '10 years of experience', '10 წლის გამოცდილება'], votes: 4,
      text: ['От нежной натуральности до роскошного объёма.', 'From soft natural sets to full volume.', 'ნაზი ნატურალურიდან მდიდრულ მოცულობამდე.'] },
    { id: 'vika', img: 'm-vika', name: ['Виктория', 'Victoria', 'ვიქტორია'], role: ['Бровист', 'Brow artist', 'წარბების ოსტატი'], exp: ['Опыт более 6 лет', 'Over 6 years of experience', '6 წელზე მეტი გამოცდილება'], votes: 0,
      text: ['Лёгкие, воздушные брови. Подберёт форму и оттенок под вас.', 'Light, airy brows. She matches shape and shade to you.', 'მსუბუქი, ჰაეროვანი წარბები. ფორმასა და ტონს თქვენზე მოარგებს.'] },
    { id: 'dasha', img: 'm-dasha', name: ['Дарья', 'Daria', 'დარია'], role: ['Наращивание ресниц', 'Eyelash extensions', 'წამწამების დაგრძელება'], exp: ['Опыт 4,5 года', '4.5 years of experience', '4,5 წლის გამოცდილება'], votes: 11,
      text: ['Выполнит любой референс. Работы долго носятся.', 'Recreates any reference. Her sets last long.', 'ნებისმიერ რეფერენსს შეასრულებს. ნამუშევარი დიდხანს ძლებს.'] },
    { id: 'dina', img: 'm-dina', name: ['Дина', 'Dina', 'დინა'], role: ['Наращивание ресниц', 'Eyelash extensions', 'წამწამების დაგრძელება'], exp: ['Опыт 2 года', '2 years of experience', '2 წლის გამოცდილება'], votes: 5,
      text: ['Мастер-юниор. Очень нежные и воздушные работы.', 'Junior artist. Very soft, airy sets.', 'უმცროსი ოსტატი. ძალიან ნაზი და ჰაეროვანი ნამუშევრები.'] },
  ],
  works: { dasha: [7, 3, 0, 5, 2, 4, 6], marina: [12, 8, 9, 11, 10], dina: [16, 14, 15, 13], vika: [19, 18, 21, 23, 20, 26, 17, 22, 24, 25] },
  rating: { value: '5.0', votes: 27, reviews: 9, url: 'https://dikidi.net/ru/profile/832392/reviews' },
  reviews,
  studio: {
    photos: ['s2', 's3'],
    quote: ['Самая цветочная и атмосферная студия красоты в Батуми', 'The most floral and atmospheric beauty studio in Batumi', 'ყველაზე ყვავილოვანი და ატმოსფერული სილამაზის სტუდია ბათუმში'],
    facts: [
      ['Анатомические кушетки', 'Anatomical treatment beds', 'ანატომიური საწოლები'],
      ['Чай или кофе для гостей', 'Tea or coffee for guests', 'ჩაი ან ყავა სტუმრებისთვის'],
      ['Работаем каждый день', 'Open every day', 'ვმუშაობთ ყოველდღე'],
    ],
  },
  address: ['Батуми, ул. Стефана Зубалашвили, 10', '10 Stefane Zubalashvili St, Batumi', 'ბათუმი, სტეფანე ზუბალაშვილის ქ. 10'],
}
