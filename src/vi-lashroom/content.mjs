// Источник: Instagram @vi.lashroom (описание, прайс в «Цена», отзывы в «Отзывы», ролики) и карточка Google Карт, снято 11.12.2026.
// Правило: нет в источнике — нет на сайте. Фото — кадры её же роликов. Тексты: [ru, en, ka].
const p = (gel, ru, en, ka) => [gel, 0, 0, [ru, en, ka]]
const level = (gel, post, name, short, work) => ({ gel, from: 0, post: `https://www.instagram.com/reel/${post}/`, name, short, work })

export default {
  slug: 'vi-lashroom',
  name: 'Vi.lashroom',
  word: 'Vi.lashroom',
  theme: { bg: '#110d13', ink: '#f0eaf0', mute: '#aa9fab', accent: '#ee6fd8', accentTip: '#ffaeee', paper: '#ead7e4', paperInk: '#1d101b' },
  title: ['Vi.lashroom — ресницы и брови в Батуми', 'Vi.lashroom — lashes and brows in Batumi', 'Vi.lashroom — წამწამები და წარბები ბათუმში'],
  whatsapp: '995558676958',
  phone: '+995 558 676 958',
  instagram: 'https://www.instagram.com/vi.lashroom',
  instagramName: '@vi.lashroom',
  geo: { lat: 41.6317708, lng: 41.6036324 },
  maps: 'https://www.google.com/maps/search/?api=1&query=Vi.lashroom+Sherif+Khimshiashvili+47a+Batumi',
  headline: [['Ресницы', 'под твои', 'черты'], ['Lashes', 'made for', 'your face'], ['წამწამები', 'შენს სახეს', 'მორგებული']],
  lead: ['Наращивание и ламинирование ресниц, коррекция и окрашивание бровей. Батуми, Шерифа Химшиашвили, 47а.', 'Lash extensions and lamination, brow shaping and tint. 47a Sherif Khimshiashvili St, Batumi.', 'წამწამების დაგრძელება და ლამინირება, წარბების კორექცია და შეღებვა. ბათუმი, შერიფ ხიმშიაშვილის 47ა.'],
  looks: [
    { img: 'h0', at: '50% 45%' }, { img: 'h1', at: '50% 35%' }, { img: 'h2', at: '50% 50%' }, { img: 'h3', at: '50% 45%' }, { img: 'h4', at: '50% 50%' },
  ],
  prices: {
    volume: [
      level(80, 'DGNwSK6MSW4', ['Классическое наращивание', 'Classic extensions', 'კლასიკური დაგრძელება'], ['Классика', 'Classic', 'კლასიკა'], ['На фото классика', 'Photo: classic', 'ფოტოზე კლასიკა']),
      level(90, 'DIqKV_kMIX1', ['Объём 1,5D – 2D', 'Volume 1.5D – 2D', 'მოცულობა 1,5D – 2D'], ['1,5 – 2D', '1.5 – 2D', '1,5 – 2D'], ['На фото объём 1,5D', 'Photo: 1.5D volume', 'ფოტოზე მოცულობა 1,5D']),
      level(100, 'DdbVM9iMzDD', ['Объём 2,5D – 3D', 'Volume 2.5D – 3D', 'მოცულობა 2,5D – 3D'], ['2,5 – 3D', '2.5 – 3D', '2,5 – 3D'], ['На фото 3D, изгибы LJ и C', 'Photo: 3D, LJ and C curls', 'ფოტოზე 3D, LJ და C მოხრა']),
      level(115, 'DMQOeFTsJBO', ['Объём 3,5D – 4D', 'Volume 3.5D – 4D', 'მოცულობა 3,5D – 4D'], ['3,5 – 4D', '3.5 – 4D', '3,5 – 4D'], ['На фото яркий объём 3D – 4D', 'Photo: bold 3D – 4D volume', 'ფოტოზე გამომხატველი მოცულობა 3D – 4D']),
    ],
    groups: [
      { name: ['Наращивание', 'Extensions', 'დაგრძელება'], items: [
        p(70, 'Уголки', 'Corners', 'კუთხეები'),
        p(30, 'Нижние ресницы', 'Lower lashes', 'ქვედა წამწამები'),
        p(10, 'Лучи', 'Rays', 'სხივები'),
        p(15, 'Снятие работы другого мастера или без нового наращивания', 'Removal of another artist’s set, or without a new set', 'სხვა ოსტატის ნამუშევრის მოხსნა ან მოხსნა ახალი დაგრძელების გარეშე'),
      ] },
      { name: ['Ламинирование ресниц', 'Lash lamination', 'წამწამების ლამინირება'], items: [
        p(80, 'Ламинирование ресниц', 'Lash lamination', 'წამწამების ლამინირება'),
        p(15, 'Окрашивание ресниц', 'Lash tint', 'წამწამების შეღებვა'),
        p(140, 'Комплекс: ламинирование ресниц, укладка, коррекция и окрашивание бровей', 'Full set: lash lamination, brow styling, shaping and tint', 'კომპლექსი: წამწამების ლამინირება, წარბების დაყენება, კორექცია და შეღებვა'),
      ] },
      { name: ['Брови', 'Brows', 'წარბები'], items: [
        p(25, 'Коррекция', 'Shaping', 'კორექცია'),
        p(25, 'Окрашивание', 'Tint', 'შეღებვა'),
        p(60, 'Долговременная укладка с коррекцией', 'Long-lasting styling with shaping', 'გრძელვადიანი დაყენება კორექციით'),
        p(80, 'Укладка, коррекция и окрашивание', 'Styling, shaping and tint', 'დაყენება, კორექცია და შეღებვა'),
      ] },
    ],
    refill: ['Коррекция наращивания — 70 % от стоимости.', 'A refill costs 70% of the full price.', 'დაგრძელების კორექცია — ღირებულების 70 %.'],
  },
  filters: [
    { id: 'lash', name: ['Наращивание', 'Extensions', 'დაგრძელება'] },
    { id: 'lami', name: ['Ламинирование', 'Lamination', 'ლამინირება'] },
    { id: 'brow', name: ['Брови', 'Brows', 'წარბები'] },
  ],
  worksTitle: ['Работы Вики', 'Vika’s work', 'ვიკას ნამუშევრები'],
  works: { lash: [2, 1, 0, 3, 6, 5, 10, 8, 7, 9, 11, 4], lami: [12, 14, 15, 13], brow: [17, 16, 18] },
  about: {
    img: 'me', at: '60% 20%',
    title: ['Привет, я Вика', 'Hi, I’m Vika', 'გამარჯობა, მე ვიკა ვარ'],
    text: [
      ['Подбираю форму и эффект под твои черты. Со мной легко.', 'I match shape and effect to your features. It’s easy with me.', 'ფორმასა და ეფექტს შენს ნაკვთებს ვუხამებ. ჩემთან მარტივია.'],
      ['Самое сложное в наращивании — не ресницы, а решить, какие хочешь. Эту часть я беру на себя.', 'The hardest part of extensions isn’t the lashes, it’s deciding which ones you want. I’ll take care of that.', 'დაგრძელებაში ყველაზე რთული წამწამები კი არა, არჩევანია. ამ ნაწილს მე ვიღებ ჩემს თავზე.'],
    ],
  },
  rating: { value: '5.0', url: 'https://www.google.com/maps/search/?api=1&query=Vi.lashroom+Sherif+Khimshiashvili+47a+Batumi', label: ['Оценка на Google Картах', 'Rating on Google Maps', 'შეფასება Google Maps-ზე'] },
  reviews: [
    ['Викуля, спасибо огромное за реснички! Ношу уже три недели, и они выглядят просто шикарно – проснулась, и уже красавица 😁 Теперь только к тебе! ❤️', 'Vika, thank you so much for the lashes! I’ve worn them for three weeks and they look gorgeous: I wake up already beautiful 😁 From now on, only you! ❤️', 'ვიკა, უღრმესი მადლობა წამწამებისთვის! უკვე სამი კვირაა მაქვს და უბრალოდ შესანიშნავად გამოიყურება – ვიღვიძებ და უკვე ლამაზი ვარ 😁 ახლა მხოლოდ შენთან! ❤️'],
    ['Замечательный мастер своего дела! 🤍 Давно не рассматривала свои глаза так близко✨ Рекомендую', 'A wonderful artist! 🤍 I haven’t looked at my eyes this closely in a long time✨ I recommend her', 'თავისი საქმის შესანიშნავი ოსტატი! 🤍 დიდი ხანია ჩემი თვალები ასე ახლოდან არ დამითვალიერებია✨ გირჩევთ'],
    ['Хотела сказать: мне очень нравятся реснички и как я ярко выгляжу, спасибо большое ❤️', 'I wanted to say I love the lashes and how striking I look, thank you so much ❤️', 'მინდოდა მეთქვა: ძალიან მომწონს წამწამები და ის, თუ როგორ გამოვიყურები, დიდი მადლობა ❤️'],
  ].map((text) => ({ text, who: ['Отзыв из Instagram', 'Review from Instagram', 'შეფასება Instagram-იდან'] })),
  studio: { title: ['Lash Room', 'Lash Room', 'Lash Room'], photos: ['s0', 's1', 's2'] },
  sources: ['Это пример, а не официальный сайт студии. Тексты, цены и фото взяты из её открытого профиля в Instagram.', 'This is a sample, not the studio’s official website. Texts, prices and photos come from its public Instagram profile.', 'ეს ნიმუშია და არა სტუდიის ოფიციალური საიტი. ტექსტები, ფასები და ფოტოები აღებულია მისი საჯარო Instagram-პროფილიდან.'],
  address: ['Батуми, ул. Шерифа Химшиашвили, 47а', '47a Sherif Khimshiashvili St, Batumi', 'ბათუმი, შერიფ ხიმშიაშვილის ქ. 47ა'],
}
