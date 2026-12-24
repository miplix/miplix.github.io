// Услуги: [ru, en, ka]. for — каким видам ухода показывать, inc — что уже внутри (см. rules.js)
const CARE = { cut: ['cut', 'both', 'wire'], dogs: ['cut', 'both', 'shed', 'wire'], every: ['cut', 'both', 'shed', 'wire', 'cat'] }
export const MAIN = [
  { id: 'spa', inc: ['cut', 'hyg', 'shed', 'wire', 'wash', 'teeth', 'paws', 'ozone', 'claws', 'ears'], for: CARE.dogs, name: ['SPA-день', 'SPA day', 'SPA-დღე'], text: ['Полный уход одним визитом. Стрижка, гигиена или вычёсывание, а с ними мытьё, зубы, лапы и озоновое джакузи.', 'Full care in one visit. A haircut, tidy-up or de-shedding, plus wash, teeth, paws and an ozone jacuzzi.', 'სრული მოვლა ერთ ვიზიტზე. შეჭრა, ჰიგიენა ან გამოვარცხნა, ასევე დაბანა, კბილები, თათები და ოზონის ჯაკუზი.'] },
  { id: 'cut', plus: ['Со стрижкой', 'With a haircut', 'შეჭრით'], inc: ['hyg', 'wash', 'claws', 'ears'], for: CARE.cut, name: ['Стрижка', 'Haircut', 'შეჭრა'], text: ['Голова и корпус, а ещё мытьё, сушка, когти и уши.', 'Head and body, plus wash, dry, claws and ears.', 'თავი და ტანი, ასევე დაბანა, გაშრობა, ბრჭყალები და ყურები.'] },
  { id: 'hyg', plus: ['С гигиеной', 'With a tidy-up', 'ჰიგიენით'], inc: ['wash', 'claws', 'ears'], for: ['cut', 'both'], name: ['Гигиена', 'Tidy-up', 'ჰიგიენა'], text: ['Длину не трогаем. Мытьё, мордочка, лапы, когти и уши.', 'Length stays as is. Wash, face, paws, claws and ears.', 'სიგრძე იგივე რჩება. დაბანა, სახე, თათები, ბრჭყალები და ყურები.'] },
  { id: 'shed', plus: ['С вычёсыванием', 'With de-shedding', 'გამოვარცხნით'], inc: ['wash', 'claws', 'ears'], for: ['shed', 'both'], name: ['Вычёсывание', 'De-shedding', 'გამოვარცხნა'], text: ['Когда шерсть повсюду. Подшёрсток, мытьё, сушка, когти и уши.', 'For when hair is everywhere. Undercoat, wash, dry, claws and ears.', 'როცა ბეწვი ყველგანაა. ქვებეწვი, დაბანა, გაშრობა, ბრჭყალები და ყურები.'] },
  { id: 'wire', plus: ['С триммингом', 'With hand stripping', 'ტრიმინგით'], inc: ['wash', 'claws', 'ears'], for: ['wire'], name: ['Тримминг', 'Hand stripping', 'ტრიმინგი'], text: ['Для жёсткой шерсти, вручную. Плюс мытьё, когти и уши.', 'For wiry coats, by hand. Plus wash, claws and ears.', 'ხისტი ბეწვისთვის, ხელით. ასევე დაბანა, ბრჭყალები და ყურები.'] },
  { id: 'catshave', inc: ['claws', 'ears'], for: ['cat'], name: ['Стрижка кошки', 'Cat haircut', 'კატის შეჭრა'], text: ['Корпус, мытьё, сушка, когти, уши и глазки.', 'Body, wash, dry, claws, ears and eyes.', 'ტანი, დაბანა, გაშრობა, ბრჭყალები, ყურები და თვალები.'] },
  { id: 'catfull', inc: ['claws', 'ears'], for: ['cat'], name: ['Вычёсывание и мытьё', 'Brush-out and wash', 'გამოვარცხნა და დაბანა'], text: ['Лишняя шерсть, мытьё, сушка, когти, уши и глазки.', 'Loose hair, wash, dry, claws, ears and eyes.', 'ზედმეტი ბეწვი, დაბანა, გაშრობა, ბრჭყალები, ყურები და თვალები.'] },
  { id: 'catdry', inc: ['claws', 'ears'], for: ['cat'], name: ['Вычёсывание без мытья', 'Brush-out, no wash', 'გამოვარცხნა დაბანის გარეშე'], text: ['Для тех, кто не дружит с водой. Лишняя шерсть, когти, уши и глазки.', 'For those not on speaking terms with water. Loose hair, claws, ears and eyes.', 'მათთვის, ვინც წყალთან არ მეგობრობს. ზედმეტი ბეწვი, ბრჭყალები, ყურები და თვალები.'] },
  { id: 'wash', for: CARE.dogs, name: ['Мытьё', 'Wash', 'დაბანა'], text: ['Помыть, высушить, причесать.', 'Wash, dry, brush.', 'დაბანა, გაშრობა, დავარცხნა.'] },
]
// Делают что-то одно: новая отметка заменяет прежнюю
export const ONE = [['catshave', 'catfull', 'catdry'], ['cut', 'wire']]
export const EXTRA = [
  { id: 'paws', for: CARE.dogs, inc: ['claws'], name: ['SPA для лап', 'Paw SPA', 'SPA თათებისთვის'] },
  { id: 'claws', name: ['Стрижка когтей', 'Claw trim', 'ბრჭყალების შეჭრა'] },
  { id: 'ears', name: ['Гигиена ушей', 'Ear care', 'ყურების ჰიგიენა'] },
  { id: 'teeth', for: CARE.dogs, name: ['Чистка зубов щёткой', 'Teeth brushing', 'კბილების გახეხვა'] },
  { id: 'tartar', for: CARE.dogs, inc: ['teeth'], name: ['Чистка зубов от камня', 'Tartar cleaning', 'კბილის ქვის მოცილება'] },
  { id: 'mats', name: ['Разбор колтунов', 'De-matting', 'გახლართული ბეწვის გაშლა'] },
  { id: 'cosm', for: CARE.dogs, name: ['Косметика по типу шерсти', 'Coat-type cosmetics', 'კოსმეტიკა ბეწვის ტიპის მიხედვით'] },
  { id: 'ozone', for: CARE.dogs, name: ['Озоновое джакузи', 'Ozone jacuzzi', 'ოზონის ჯაკუზი'] },
  { id: 'color', for: CARE.dogs, name: ['Креативное окрашивание', 'Creative colouring', 'კრეატიული შეღებვა'] },
  { id: 'calm', name: ['Питомец волнуется', 'My pet gets nervous', 'ცხოველი ღელავს'], hint: ['Расскажите, что его пугает.', 'Tell us what worries them.', 'მოგვიყევით, რა აშინებს.'] },
]
// Отдельная карточка: её просил салон, у образца такой услуги нет
export const GUARD = { id: 'bugs', name: ['Профилактика паразитов', 'Flea and tick prevention', 'პარაზიტების პროფილაქტიკა'], text: ['Блохи и клещи: защита или удаление', 'Fleas and ticks: protection or removal', 'რწყილები და ტკიპები: დაცვა ან მოცილება'] }
