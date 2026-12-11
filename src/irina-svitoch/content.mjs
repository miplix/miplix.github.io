// Источник: DIKIDI 892658 (описание, 18 услуг, портфолио, отзывы) и Instagram @irina_pmu_beauty, снято 11.12.2026.
// Правило: нет в источнике — нет на сайте. Тексты: [ru, en, ka].
const p = (gel, min, ru, en, ka, from = 0) => [gel, from, min, [ru, en, ka]]

export default {
  slug: 'irina-svitoch',
  name: 'Iryna Svitoch',
  word: 'Iryna Svitoch',
  theme: { bg: '#14100d', ink: '#efe9e1', mute: '#aaa095', accent: '#d8a760', accentTip: '#f0cf98', paper: '#e6d8c3', paperInk: '#1d150d' },
  title: ['Ирина Свиточ — брови, ресницы и перманент в Батуми', 'Iryna Svitoch — brows, lashes and permanent makeup in Batumi', 'ირინა სვიტოჩი — წარბები, წამწამები და პერმანენტი ბათუმში'],
  whatsapp: '995511187079',
  phone: '+995 511 187 079',
  booking: 'https://dikidi.net/892658',
  instagram: 'https://www.instagram.com/irina_pmu_beauty',
  instagramName: '@irina_pmu_beauty',
  geo: { lat: 41.643632, lng: 41.620368 },
  maps: 'https://www.google.com/maps/search/?api=1&query=41.643632%2C41.620368',
  headline: [['Раскрыть', 'вашу природную', 'красоту'], ['Reveal', 'your natural', 'beauty'], ['გამოავლინეთ', 'ბუნებრივი', 'სილამაზე']],
  lead: ['Перманентный макияж, ламинирование, оформление бровей и удаление старого татуажа. Батуми, Горгиладзе, 88.', 'Permanent makeup, lamination, brow shaping and old tattoo removal. 88 Gorgiladze St, Batumi.', 'პერმანენტული მაკიაჟი, ლამინირება, წარბების გაფორმება და ძველი ტატუაჟის მოცილება. ბათუმი, გორგილაძის 88.'],
  looks: [
    { img: 'h0', by: 'lash', at: '50% 50%' },
    { img: 'h1', by: 'pmu', at: '45% 50%' },
    { img: 'h2', by: 'lash', at: '50% 40%' },
    { img: 'h3', by: 'brow', at: '40% 50%' },
    { img: 'h4', by: 'lash', at: '45% 50%' },
  ],
  prices: {
    groups: [
      { name: ['Брови', 'Brows', 'წარბები'], items: [
        p(45, 60, 'Архитектура и окрашивание', 'Brow architecture and tint', 'წარბების არქიტექტურა და შეღებვა'),
        p(25, 45, 'Архитектура формы', 'Brow architecture', 'წარბების ფორმის არქიტექტურა', 1),
        p(20, 30, 'Коррекция', 'Brow shaping', 'წარბების კორექცია'),
        p(20, 15, 'Окрашивание', 'Brow tint', 'წარბების შეღებვა'),
        p(50, 60, 'Ламинирование', 'Brow lamination', 'წარბების ლამინირება'),
        p(70, 60, 'Ламинирование+', 'Brow lamination+', 'წარბების ლამინირება+'),
        p(90, 60, 'Ламинирование Premium', 'Brow lamination Premium', 'წარბების ლამინირება Premium'),
      ] },
      { name: ['Перманент и удаление', 'Permanent makeup and removal', 'პერმანენტი და მოცილება'], items: [
        p(280, 150, 'Перманент бровей', 'Permanent brows', 'წარბების პერმანენტი'),
        p(180, 120, 'Коррекция перманента бровей', 'Permanent brows touch-up', 'წარბების პერმანენტის კორექცია'),
        p(150, 60, 'Межресничка', 'Lash line enhancement', 'წამწამთაშორისი პერმანენტი'),
        p(100, 60, 'Коррекция межреснички', 'Lash line touch-up', 'წამწამთაშორისი პერმანენტის კორექცია'),
        p(50, 55, 'Лазерное удаление перманента и тату', 'Laser removal of permanent makeup and tattoos', 'პერმანენტისა და ტატუს ლაზერული მოცილება', 1),
        p(80, 60, 'Удаление ремувером', 'Removal with a remover', 'მოცილება რემუვერით', 1),
      ] },
      { name: ['Ресницы и уход', 'Lashes and care', 'წამწამები და მოვლა'], items: [
        p(100, 90, 'Ламинирование ресниц', 'Lash lamination', 'წამწამების ლამინირება'),
        p(20, 30, 'Окрашивание ресниц', 'Lash tint', 'წამწამების შეღებვა'),
        p(15, 40, 'Итальянская коррекция', 'Italian correction', 'იტალიური კორექცია', 1),
        p(15, 30, 'Восковая эпиляция частей лица', 'Facial waxing', 'სახის ნაწილების ცვილით ეპილაცია', 1),
        p(20, 30, 'Консультация', 'Consultation', 'კონსულტაცია'),
      ] },
    ],
  },
  filters: [
    { id: 'lash', name: ['Ресницы', 'Lashes', 'წამწამები'] },
    { id: 'brow', name: ['Брови', 'Brows', 'წარბები'] },
    { id: 'pmu', name: ['Перманент', 'Permanent makeup', 'პერმანენტი'] },
  ],
  worksTitle: ['Работы Ирины', 'Iryna’s work', 'ირინას ნამუშევრები'],
  works: { lash: [0, 1, 2, 3], brow: [4, 5, 7, 6, 8], pmu: [11, 9, 10, 12] },
  about: {
    img: 'me', at: '25% 50%',
    title: ['Ирина Свиточ', 'Iryna Svitoch', 'ირინა სვიტოჩი'],
    text: [
      ['Моя задача — показать, как можно подчеркнуть вашу природную красоту и улучшить черты лица с помощью правильных акцентов.', 'My job is to show how the right accents can bring out your natural beauty and refine your features.', 'ჩემი ამოცანაა გაჩვენოთ, როგორ შეიძლება სწორი აქცენტებით ხაზი გაუსვათ ბუნებრივ სილამაზეს და დახვეწოთ სახის ნაკვთები.'],
      ['Глаза и брови — это то, на что всегда в первую очередь обращают внимание.', 'Eyes and brows are always the first thing people notice.', 'თვალები და წარბები ყოველთვის პირველი იპყრობს ყურადღებას.'],
    ],
    sign: ['Мастер, преподаватель и спикер с 2013 года', 'Artist, teacher and speaker since 2013', 'ოსტატი, მასწავლებელი და სპიკერი 2013 წლიდან'],
  },
  rating: { value: '5.0', votes: 26, reviews: 7, url: 'https://dikidi.net/ru/profile/892658/reviews' },
  reviews: [
    ['Супер реснички. Я довольна', 'Super lashes. I’m happy', 'სუპერ წამწამები. კმაყოფილი ვარ'],
    ['Лазерное удаление перманента бровей. 1 процедура. 👍👍👍', 'Laser removal of permanent brows. 1 session. 👍👍👍', 'წარბების პერმანენტის ლაზერული მოცილება. 1 პროცედურა. 👍👍👍'],
    ['Лами ресниц🔥🔥🔥', 'Lash lami🔥🔥🔥', 'წამწამების ლამი🔥🔥🔥'],
  ].map((text) => ({ text, who: ['Анонимный отзыв', 'Anonymous review', 'ანონიმური შეფასება'], date: '2025-10-31' })),
  studio: {
    title: ['Процедуры и обучение', 'Treatments and training', 'პროცედურები და სწავლება'],
    photos: ['s0', 's1', 's2'],
  },
  address: ['Батуми, ул. Зураба Горгиладзе, 88', '88 Zurab Gorgiladze St, Batumi', 'ბათუმი, ზურაბ გორგილაძის ქ. 88'],
}
