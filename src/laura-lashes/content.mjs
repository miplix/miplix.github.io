// Источник: Instagram @laura.lashes.studio (описание, прайс в PRICE LIST, подписи и фото постов) и карточка Google Карт, снято 11.12.2026.
// Правило: нет в источнике — нет на сайте. Тексты: [ru, en, ka].
const p = (gel, ru, en, ka) => [gel, 0, 0, [ru, en, ka]]
const from = (gel, ru, en, ka) => [gel, 1, 0, [ru, en, ka]]
// пятый элемент — полное имя для сообщения в WhatsApp: «Классика» без уровня мастера ничего не скажет
const WHO = { m: ['мастер', 'master', 'მასტერი'], t: ['топ-мастер', 'top master', 'ტოპ-მასტერი'], l: ['мастер Лаура', 'Laura', 'ლაურა'] }
const lash = (gel, who, ...name) => [gel, 0, 0, name, name.map((n, i) => `${['Наращивание ресниц', 'Lash extensions', 'წამწამების დაგრძელება'][i]}: ${n}, ${WHO[who][i]}`)]
const set = (who, classic, d2, d3, d4, d5, mega) => [
  lash(classic, who, 'Классика', 'Classic', 'კლასიკა'), lash(d2, who, '2D', '2D', '2D'), lash(d3, who, '3D', '3D', '3D'), lash(d4, who, '4D', '4D', '4D'),
  d5 && lash(d5, who, '5D', '5D', '5D'), mega && lash(mega, who, 'Мега-объём', 'Mega volume', 'მეგა მოცულობა'),
].filter(Boolean)
const nails = (gel, l) => [gel, 0, 0, [`Длина ${l}`, `Length ${l}`, `სიგრძე ${l}`], [`Наращивание ногтей, длина ${l}`, `Nail extensions, length ${l}`, `ფრჩხილების დაგრძელება, სიგრძე ${l}`]]
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Laura+Lashes+Studio+Rustavi'

export default {
  slug: 'laura-lashes',
  share: 'en',
  name: 'Laura Lashes Studio',
  word: 'Laura Lashes',
  theme: { bg: '#171110', ink: '#f5ece8', mute: '#b5a39c', accent: '#f2a58f', accentTip: '#ffd2c4', paper: '#f0dcd3', paperInk: '#241815' },
  title: ['Laura Lashes Studio — ресницы, ногти и брови в Рустави', 'Laura Lashes Studio — lashes, nails and brows in Rustavi', 'Laura Lashes Studio — წამწამები, ფრჩხილები და წარბები რუსთავში'],
  whatsapp: '995591474848',
  phone: '+995 591 47 48 48',
  instagram: 'https://www.instagram.com/laura.lashes.studio',
  instagramName: '@laura.lashes.studio',
  geo: { lat: 41.5547985, lng: 44.9824134 },
  maps: MAPS,
  headline: [['Ресницы,', 'ногти', 'и брови'], ['Lashes,', 'nails', 'and brows'], ['წამწამები,', 'ფრჩხილები,', 'წარბები']],
  lead: ['Процедуры в 4 и 6 рук: ресницы, брови, маникюр и педикюр за 2 часа. Рустави, ул. Палиашвили, 4б.', 'Treatments in 4 and 6 hands: lashes, brows, manicure and pedicure in 2 hours. 4b Paliashvili St, Rustavi.', 'პროცედურები 4 და 6 ხელში: წამწამები, წარბები, მანიკური და პედიკური 2 საათში. რუსთავი, ფალიაშვილის ქ. 4ბ.'],
  looks: [
    { img: 'h0', at: '50% 45%' }, { img: 'h1', at: '50% 40%' }, { img: 'h2', at: '50% 40%' }, { img: 'h3', at: '50% 45%' }, { img: 'h4', at: '50% 50%' },
  ],
  prices: {
    groups: [
      { name: ['Наращивание ресниц: мастер', 'Lash extensions: master', 'წამწამების დაგრძელება: მასტერი'], items: set('m', 50, 60, 70, 80) },
      { name: ['Топ-мастер', 'Top master', 'ტოპ-მასტერი'], items: set('t', 60, 70, 80, 90, 100, 120) },
      { name: ['Ведущий мастер Лаура', 'Leading master Laura', 'წამყვანი მასტერი ლაურა'], items: set('l', 80, 90, 100, 110, 120, 140) },
      { name: ['Дополнительно к ресницам', 'Lash add-ons', 'დამატებით წამწამებზე'], items: [
        p(5, 'Изгиб L или M', 'L or M curl', 'L ან M მოხრა'),
        p(5, 'Цветные ресницы', 'Coloured lashes', 'ფერადი წამწამები'),
        p(20, 'Аниме-ресницы', 'Anime lashes', 'ანიმე წამწამები'),
        p(10, 'Снятие нашей работы', 'Removal of our work', 'ჩვენი ნამუშევრის მოხსნა'),
        from(15, 'Снятие работы другого мастера', 'Removal of another artist’s work', 'სხვა ოსტატის ნამუშევრის მოხსნა'),
      ] },
      { name: ['Ламинирование и брови', 'Lamination and brows', 'ლამინირება და წარბები'], items: [
        p(60, 'Ламинирование ресниц', 'Lash lamination', 'წამწამების ლამინირება'),
        p(70, 'Ламинирование ресниц у Лауры', 'Lash lamination by Laura', 'წამწამების ლამინირება ლაურასთან'),
        p(50, 'Ламинирование бровей', 'Brow lamination', 'წარბების ლამინირება'),
        p(60, 'Ламинирование бровей у Лауры', 'Brow lamination by Laura', 'წარბების ლამინირება ლაურასთან'),
        p(10, 'Коррекция бровей', 'Brow shaping', 'წარბების კორექცია'),
        p(20, 'Окрашивание бровей', 'Brow tint', 'წარბების შეღებვა'),
      ] },
      { name: ['Маникюр', 'Manicure', 'მანიკური'], items: [
        p(20, 'Классический маникюр', 'Classic manicure', 'კლასიკური მანიკური'),
        p(30, 'Маникюр с гель-лаком', 'Gel polish manicure', 'მანიკური გელ-ლაქით'),
        from(40, 'Гель на свои ногти', 'Gel on natural nails', 'გელი საკუთარ ფრჩხილებზე'),
        from(5, 'Дизайн', 'Design', 'დიზაინი'),
        p(5, 'Снятие без нового покрытия', 'Removal only', 'მხოლოდ მოხსნა'),
      ] },
      { name: ['Наращивание ногтей', 'Nail extensions', 'ფრჩხილების დაგრძელება'], items: [
        nails(60, '1–2'), nails(70, '3–4'), nails(80, '5–6'), nails(90, '7–8'),
        p(5, 'Снятие перед новым наращиванием', 'Removal before a new set', 'მოხსნა ახალი დაგრძელების წინ'),
        p(10, 'Снятие наращивания', 'Extension removal only', 'მხოლოდ დაგრძელების მოხსნა'),
      ] },
      { name: ['Педикюр', 'Pedicure', 'პედიკური'], items: [
        p(35, 'Смарт-педикюр', 'Smart pedicure', 'სმარტ პედიკური'),
        p(40, 'Классический педикюр', 'Classic wet pedicure', 'კლასიკური პედიკური'),
        p(50, 'Смарт-педикюр с гель-лаком', 'Smart pedicure with gel polish', 'სმარტ პედიკური გელ-ლაქით'),
        p(55, 'Классический педикюр с гель-лаком', 'Wet pedicure with gel polish', 'კლასიკური პედიკური გელ-ლაქით'),
      ] },
    ],
    refill: ['Коррекция ресниц — 70 % от стоимости.', 'A lash refill costs 70% of the full price.', 'წამწამების კორექცია — ღირებულების 70 %.'],
  },
  filters: [
    { id: 'lash', name: ['Ресницы', 'Lashes', 'წამწამები'] },
    { id: 'brow', name: ['Брови', 'Brows', 'წარბები'] },
    { id: 'nail', name: ['Ногти', 'Nails', 'ფრჩხილები'] },
  ],
  worksTitle: ['Работы студии', 'Our work', 'სტუდიის ნამუშევრები'],
  works: { lash: [0, 1, 2, 18, 4, 5, 3, 19], brow: [6, 7, 8, 9], nail: [12, 11, 10, 14, 13, 15, 17, 16] },
  about: {
    img: 'me', at: '50% 30%',
    title: ['Все мастера учились у Лауры', 'Every artist trained with Laura', 'ყველა მასტერი ლაურას მოსწავლეა'],
    text: [
      ['В студии работают только специалисты, которые прошли обучение у Лауры.', 'Only specialists trained by Laura work at the studio.', 'სტუდიაში მუშაობენ მხოლოდ ის სპეციალისტები, რომლებმაც ლაურასთან ისწავლეს.'],
      ['Гарантия — 1 неделя. Если заметите дефект, исправим бесплатно.', 'One-week guarantee: if you notice a defect, we fix it free of charge.', 'გარანტია — 1 კვირა. თუ დეფექტს შეამჩნევთ, სრულიად უფასოდ შევასწორებთ.'],
    ],
  },
  rating: { value: '4.7', url: MAPS, label: ['Оценка на Google Картах', 'Rating on Google Maps', 'შეფასება Google Maps-ზე'] },
  reviews: [{
    text: ['Запишите меня к любой, мне всё равно. Кажется, я уже была у всех ваших специалистов, и у всех получается одинаковый результат.', 'Book me with anyone, I don’t mind. I think I’ve already been to all your specialists, and the result is the same with each of them.', 'ნებისმიერთან ჩამწერეთ, სულ ერთია ჩემთვის. მგონი, თქვენს ყველა სპეციალისტთან ვიყავი უკვე და ყველა ერთსა და იმავეს მიკეთებს — ყველასთან იგივე შედეგი მაქვს.'],
    who: ['Клиентка по телефону, из поста студии', 'A client on the phone, from the studio’s post', 'კლიენტი ტელეფონზე, სტუდიის პოსტიდან'],
  }],
  studio: { title: ['В студии', 'At the studio', 'სტუდიაში'], photos: ['s0', 's1', 's2'] },
  sources: ['Это пример, а не официальный сайт студии. Тексты, цены и фото взяты из её открытого профиля в Instagram.', 'This is a sample, not the studio’s official website. Texts, prices and photos come from its public Instagram profile.', 'ეს ნიმუშია და არა სტუდიის ოფიციალური საიტი. ტექსტები, ფასები და ფოტოები აღებულია მისი საჯარო Instagram-პროფილიდან.'],
  address: ['Рустави, ул. Палиашвили, 4б', '4b Paliashvili St, Rustavi', 'რუსთავი, ფალიაშვილის ქ. 4ბ'],
}
