// Услуги: [ru, en, ka]. for — каким видам ухода показывать
const CARE = { cut: ['cut', 'both', 'wire'], dogs: ['cut', 'both', 'shed', 'wire'], every: ['cut', 'both', 'shed', 'wire', 'cat'] }
export const MAIN = [
  { id: 'cut', for: CARE.cut, name: ['Стрижка', 'Haircut', 'შეჭრა'], text: ['Голова и корпус, а ещё мытьё, сушка, когти и уши.', 'Head and body, plus wash, dry, claws and ears.', 'თავი და ტანი, ასევე დაბანა, გაშრობა, ბრჭყალები და ყურები.'] },
  { id: 'hyg', for: ['cut', 'both'], name: ['Гигиена', 'Tidy-up', 'ჰიგიენა'], text: ['Длину не трогаем. Мытьё, мордочка, лапы, когти и уши.', 'Length stays as is. Wash, face, paws, claws and ears.', 'სიგრძე იგივე რჩება. დაბანა, სახე, თათები, ბრჭყალები და ყურები.'] },
  { id: 'shed', for: ['shed', 'both'], name: ['Вычёсывание', 'De-shedding', 'გამოვარცხნა'], text: ['Когда шерсть повсюду. Подшёрсток, мытьё, сушка, когти и уши.', 'For when hair is everywhere. Undercoat, wash, dry, claws and ears.', 'როცა ბეწვი ყველგანაა. ქვებეწვი, დაბანა, გაშრობა, ბრჭყალები და ყურები.'] },
  { id: 'wire', for: ['wire'], name: ['Тримминг', 'Hand stripping', 'ტრიმინგი'], text: ['Для жёсткой шерсти, вручную. Плюс мытьё, когти и уши.', 'For wiry coats, by hand. Plus wash, claws and ears.', 'ხისტი ბეწვისთვის, ხელით. ასევე დაბანა, ბრჭყალები და ყურები.'] },
  { id: 'catshave', for: ['cat'], name: ['Стрижка кошки', 'Cat haircut', 'კატის შეჭრა'], text: ['Корпус, мытьё, сушка, когти, уши и глазки.', 'Body, wash, dry, claws, ears and eyes.', 'ტანი, დაბანა, გაშრობა, ბრჭყალები, ყურები და თვალები.'] },
  { id: 'catfull', for: ['cat'], name: ['Вычёсывание и мытьё', 'Brush-out and wash', 'გამოვარცხნა და დაბანა'], text: ['Лишняя шерсть, мытьё, сушка, когти, уши и глазки.', 'Loose hair, wash, dry, claws, ears and eyes.', 'ზედმეტი ბეწვი, დაბანა, გაშრობა, ბრჭყალები, ყურები და თვალები.'] },
  { id: 'catdry', for: ['cat'], name: ['Вычёсывание без мытья', 'Brush-out, no wash', 'გამოვარცხნა დაბანის გარეშე'], text: ['Для тех, кто не дружит с водой.', 'For those not on speaking terms with water.', 'მათთვის, ვინც წყალთან არ მეგობრობს.'] },
  { id: 'wash', for: CARE.dogs, name: ['Мытьё', 'Wash', 'დაბანა'], text: ['Помыть, высушить, причесать.', 'Wash, dry, brush.', 'დაბანა, გაშრობა, დავარცხნა.'] },
  { id: 'bugs', for: CARE.every, name: ['Удаление паразитов', 'Flea and tick care', 'პარაზიტების მოცილება'], text: ['Если беспокоят блохи или клещи.', 'If fleas or ticks are a bother.', 'თუ რწყილები ან ტკიპები აწუხებს.'] },
  { id: 'spa', for: CARE.dogs, name: ['SPA-день', 'SPA day', 'SPA-დღე'], text: ['Шерсть, зубы, лапы и озоновое джакузи.', 'Coat, teeth, paws and an ozone jacuzzi.', 'ბეწვი, კბილები, თათები და ოზონის ჯაკუზი.'] },
]
export const EXTRA = [
  { id: 'paws', name: ['SPA для лап', 'Paw SPA', 'SPA თათებისთვის'] },
  { id: 'claws', name: ['Стрижка когтей', 'Claw trim', 'ბრჭყალების შეჭრა'] },
  { id: 'ears', name: ['Гигиена ушей', 'Ear care', 'ყურების ჰიგიენა'] },
  { id: 'teeth', name: ['Чистка зубов щёткой', 'Teeth brushing', 'კბილების გახეხვა'] },
  { id: 'tartar', name: ['Чистка зубов от камня', 'Tartar cleaning', 'კბილის ქვის მოცილება'] },
  { id: 'mats', name: ['Разбор колтунов', 'De-matting', 'გახლართული ბეწვის გაშლა'] },
  { id: 'cosm', name: ['Косметика по типу шерсти', 'Coat-type cosmetics', 'კოსმეტიკა ბეწვის ტიპის მიხედვით'] },
  { id: 'ozone', name: ['Озоновое джакузи', 'Ozone jacuzzi', 'ოზონის ჯაკუზი'] },
  { id: 'color', name: ['Креативное окрашивание', 'Creative colouring', 'კრეატიული შეღებვა'] },
  { id: 'calm', name: ['Питомец волнуется', 'My pet gets nervous', 'ცხოველი ღელავს'], text: ['Расскажите, что его пугает.', 'Tell us what worries them.', 'მოგვიყევით, რა აშინებს.'] },
]
