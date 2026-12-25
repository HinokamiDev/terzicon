export const about = {
  name: { en: 'Muscle', tr: 'Kas' },
  topic: 'Health',
  sectors: ['health', 'books'],
  words: { en: ['biceps', 'flexed arm', 'strength'], tr: ['pazı', 'kuvvet', 'bükülü kol'] },
};

export function draw() {
  return {
    body: [
      'M6.4 2H10.6C12 2 12.8 3 12.6 4.4L12.2 7C12 8.2 11.4 8.8 10.4 9L10.8 12.4C12.4 10.4 15 9.6 17.2 10.2C20.2 11 22 13.6 22 16.6V19.4C19.8 21.2 16.4 22 12.4 22C6.2 22 2 21 2 16.4C2 12 3.4 6.8 4 4C4.2 2.8 5 2 6.4 2z',
    ],
    details: ['M10.9 12.4C10.4 14 10.8 15.6 12.2 16.8'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'biceps', 'flexed arm', 'muscle', 'strength', 'strong', 'workout', 'bodybuilding', 'training',
    'power', 'you can do it', 'arm day', 'protein', 'muscle gain', 'fitness', 'get stronger',
    'show your muscles', 'arm workout', 'strong as an ox', 'resistance', 'gains', 'gym membership',
    'lift weights', 'sore after workout', 'personal trainer', 'bicep curl', 'muscle cramp', 'buff',
    'weightlifting', 'flex', 'i feel weak',
  ],
  tr: [
    'pazı', 'kas', 'güçlü kol', 'bilek gücü', 'kuvvet', 'spor yap', 'fitness', 'vücut geliştirme',
    'antrenman', 'kol kası', 'dayanıklı', 'güçlen', 'başarabilirsin', 'motivasyon', 'bükülü kol',
    'kas yapmak', 'protein tozu', 'kol günü', 'kaslı', 'güçlüyüm', 'haydi yapabilirsin', 'adale',
    'kolumu sıkınca çıkan', 'baklava gibi vücut', 'zayıfım güçlenmek istiyorum',
    'spor salonu üyeliği', 'ağırlık kaldırma', 'temel reis', 'pazu', 'pazılarını göster',
    'kaslarım ağrıyor', 'kas tutulması', 'halter', 'triceps', 'yaparsın aslanım',
  ],
};
