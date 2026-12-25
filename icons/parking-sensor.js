import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Parking sensor', tr: 'Park sensörü' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['park assist', 'reverse sensor', 'proximity warning'],
    tr: ['geri görüş', 'park yardımı', 'mesafe uyarısı', 'otomatik park'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 5, 13, 14), evenRadius(p, 2.8))],
    details: ['M6.9 15.6V8.6H8.8A2.15 2.15 0 0 1 8.8 12.9H7'],
    lines: ['M17.2 9A4.6 4.6 0 0 1 17.2 15', 'M19.6 5.6A9.4 9.4 0 0 1 19.6 18.4'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'parking assist', 'reversing sensor', 'backup sensor', 'beeps when reversing', 'rear sensors',
    'front sensors', 'obstacle detection', 'distance to the wall', 'park without bumping',
    'car with waves behind', 'curved lines behind car', 'reversing camera', 'rear view assist',
    'self parking', 'parallel parking help', 'bumper sensors', 'blind spot', 'parking aid',
    'how close am i',
  ],
  tr: [
    'park yardımcısı', 'geri park sensörü', 'ön park sensörü', 'arka sensör', 'park uyarısı',
    'bip bip öten sistem', 'geri giderken uyaran', 'duvara ne kadar kaldı', 'çarpmadan park et',
    'park edemiyorum', 'arabadan yayılan dalgalar', 'arkasında yay çizgileri olan araba',
    'mesafe ölçer', 'engel algılama', 'geri manevra', 'geri kamera', 'kör nokta',
    'yakınlık sensörü', 'park kolaylığı', 'paralel park', 'park pilotu', 'tampondaki yuvarlaklar',
    'geri görüş sistemi', 'arkayı görme', 'park sensörü taktırma',
  ],
};
