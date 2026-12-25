import { circle } from '#draw';

export const about = {
  name: { en: 'Wiper', tr: 'Silecek' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['windshield wiper', 'windscreen', 'wiper blade'],
    tr: ['cam sileceği', 'silecek değişimi', 'silecek suyu', 'ön cam'],
  },
};

export function draw() {
  return {
    body: [
      'M3.2 7.4C8.6 3 15.4 3 20.8 7.4C21.9 8.3 22.3 9 21.8 10.2L19.6 16C19.2 17 18.4 17.2 17.4 16.8C13.8 15.4 10.2 15.4 6.6 16.8C5.6 17.2 4.8 17 4.4 16L2.2 10.2C1.7 9 2.1 8.3 3.2 7.4z',
    ],
    details: ['M12 18L7.4 8.6'],
    lines: ['M12.6 19.2L11.4 16.8'],
    solid: [circle(12.6, 20, 2)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wipers', 'windscreen wiper', 'car wiper', 'wiper arm', 'wiper rubber', 'wiper replacement',
    'washer fluid', 'screen wash', 'clear the windshield', 'cant see in the rain', 'streaky glass',
    'squeaky wipers', 'rear wiper', 'rain sensor', 'wiper motor', 'front glass cleaner arm',
    'wiper speed', 'swipes the rain off', 'wiper set',
  ],
  tr: [
    'silecekler', 'cam silme kolu', 'silecek lastiği', 'silecek süpürgesi', 'arka silecek',
    'yağmurda camı silen şey', 'ön camdaki çubuk', 'camı silen kol', 'yelpaze gibi cam silici',
    'cam göremiyorum yağmur yağıyor', 'silecek çalışmıyor', 'silecek iz bırakıyor',
    'silecek ses yapıyor', 'silecek motoru', 'cam suyu', 'cam yıkama suyu', 'fıskiye',
    'yağmur sensörü', 'camı temizle', 'buğulu camı sil', 'silecek hızı', 'silecek kolu',
    'yağışlı hava görüşü', 'cam lastiği değişimi', 'silecek takımı',
  ],
};
