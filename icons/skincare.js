import { sparkle } from '#draw';

export const about = {
  name: { en: 'Skincare', tr: 'Cilt bakımı' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['skin care', 'face care', 'skin type', 'facial', 'glowing skin'],
    tr: ['yüz bakımı', 'cilt tipi', 'temiz yüz', 'maske bakımı'],
  },
};

export function draw() {
  return {
    body: [
      'M10.4 2.6C15.4 2.6 18.8 6 18.8 11C18.8 16.8 14.4 22 10.4 22S2 16.8 2 11C2 6 5.4 2.6 10.4 2.6z',
    ],
    details: [
      'M5.8 10.4A2 2 0 0 0 8.8 10.4',
      'M12 10.4A2 2 0 0 0 15 10.4',
      'M8.2 15.8A3.4 3.4 0 0 0 12.6 15.8',
    ],
    solid: [sparkle(20, 4.4, 3.2)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'skincare', 'beauty routine', 'my skin is dry', 'breakouts', 'acne care', 'anti aging',
    'face mask', 'clear complexion', 'pores', 'oily skin', 'sensitive skin', 'dermatology',
    'book a facial', 'beauty treatment', 'face with sparkles', 'healthy skin', 'moisturise my face',
    'skin analysis', 'wrinkle care', 'complexion', 'spa face treatment',
  ],
  tr: [
    'cilt bakım ürünleri', 'yüz kremi sürmek', 'cildim kuruyor', 'sivilcem çıktı',
    'gözenek temizliği', 'yüzüm yağlanıyor', 'güzellik bakımı', 'yüz maskesi', 'havlu bantlı yüz',
    'pürüzsüz ten', 'cilt analizi', 'bakım rutini', 'cildime ne iyi gelir', 'kuru cilt',
    'karma cilt', 'hassas ciltler için', 'dermatoloji', 'kırışıklık karşıtı',
    'yaşlanma karşıtı bakım', 'estetik merkezi', 'cilt randevusu al', 'ışıl ışıl yüz',
    'siyah nokta', 'güzellik salonu bakımı', 'yüzümü temizlemek istiyorum', 'akne', 'ten bakımı',
  ],
};
