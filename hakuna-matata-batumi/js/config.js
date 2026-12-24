// Всё, что салон меняет сам
export const SALON = {
  whatsapp: '995599570457',
  // Ссылка банка на предоплату. Пусто — ссылку присылает салон в WhatsApp после подтверждения времени
  payUrl: '',
  branches: [
    { id: 'pirosmani', street: ['ул. Пиросмани, 19', '19 Pirosmani St', 'ფიროსმანის ქ. 19'], hours: ['Каждый день 9:30–21:30', 'Every day 9:30–21:30', 'ყოველდღე 9:30–21:30'], map: 'https://www.google.com/maps/search/?api=1&query=41.6394767%2C41.6173739' },
    { id: 'abuseridze', street: ['ул. Тбел Абусеридзе, 3', '3 Tbel Abuseridze St', 'ტბელ აბუსერიძის ქ. 3'], hours: null, map: 'https://www.google.com/maps/search/?api=1&query=3%20Tbel%20Abuseridze%20St%2C%20Batumi' },
  ],
  times: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
}
