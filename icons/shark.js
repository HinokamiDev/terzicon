import { circle } from '#draw';

export const about = {
  name: { en: 'Shark', tr: 'Köpek balığı' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books'],
  words: {
    en: ['great white', 'sea predator', 'jaws'],
    tr: ['büyük beyaz', 'camgöz', 'deniz yırtıcısı'],
  },
};

/** Dark back, pale belly, tall fin and open jaws below the nose. */
export function draw() {
  const eye = circle(8, 11, 0.85);
  return {
    body: [
      'M2 10.2C5.4 7.8 9 6.8 12.6 7.2C16 7.6 18.4 9.2 20 11.8L19.4 14C17 17 13.6 18.8 10 18.8C7.6 18.8 5.6 18 4.6 16.4L9.8 14.8L2.8 12.8z',
    ],
    solid: [
      'M2 10.2C5.4 7.8 9 6.8 12.6 7.2C16 7.6 18.4 9.2 20 11.8L19.4 14C16.6 13.6 14.6 13 12.6 13C11.4 13 10.6 14 9.8 14.8L2.8 12.8z' +
        eye,
      'M10.4 8C11 4.8 13 2.6 16.4 1.8C15.6 4 15.8 6.4 17 9.2z',
      'M18 13C18.6 10 20 7.6 22.2 6C21.6 8.4 21.4 10.4 21.4 12.4C21.4 14.4 21.8 16 22.4 17.6C20.4 17.2 18.8 15.4 18 13z',
      'M10.6 17.8L15 16.6C15 18.6 15.4 20.6 16.6 22.2C13.4 22 11.2 20.4 10.6 17.8z',
      'M3.6 12.6L4.6 15.2L6 13zM6.4 13.2L7.4 15.6L8.8 13.8z',
    ],
    selected: { dots: [eye] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shark', 'great white', 'shark fin', 'man eater fish', 'sea predator', 'ocean predator',
    'predator fish', 'sharp teeth fish', 'fin in water', 'sharks', 'shark week', 'loan shark',
    'shark attack', 'hammerhead', 'cage diving', 'no swimming sharks', 'baby shark', 'shark tank',
    'dangerous waters', 'doo doo doo', 'triangle fin', 'rows of teeth', 'surfer attack',
    'smells blood', 'scary fish', 'apex sea hunter', 'ocean movie monster', 'investors tv show',
    'grey big fish',
  ],
  tr: [
    'köpek balığı', 'köpekbalığı', 'büyük beyaz', 'sivri dişli balık', 'denizde tehlike',
    'yırtıcı balık', 'okyanus canavarı', 'akvaryum köpek balığı', 'sivri yüzgeç',
    'kocaman ağızlı balık', 'deniz yırtıcısı', 'üçgen sırt yüzgeci', 'köpek balığı saldırısı',
    'çekiç başlı', 'insan yiyen balık', 'camgöz', 'yavru köpek balığı', 'suda gezen yüzgeç',
    'üçgen yüzgeçli', 'denizin en korkulanı', 'sıra sıra dişli', 'dişleri jilet gibi',
    'yırtıcı deniz canlısı', 'daldığında karşına çıkan', 'köpek balıkları', 'kan kokusu alan',
    'bebek şarkısı balığı', 'tefeci', 'okyanusta sörfçüye saldıran', 'kıkırdaklı balık',
    'yüzgeci suyun üstünde',
  ],
};
