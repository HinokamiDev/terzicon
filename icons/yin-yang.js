import { circle } from '#draw';

export const about = {
  name: { en: 'Yin yang', tr: 'Yin yang' },
  topic: 'Games and culture',
  sectors: ['books', 'health'],
  words: { en: ['taoism', 'balance', 'harmony'], tr: ['denge', 'taoizm', 'zıtların uyumu'] },
};

/** The dark half stays filled; the selected drawing cuts the light half out of the disc instead. */
export function draw() {
  const dark = 'M12 2A10 10 0 0 1 12 22A5 5 0 0 1 12 12A5 5 0 0 0 12 2z';
  const light = 'M16.8 5.6A5 5 0 0 1 12 12A5 5 0 0 0 7.2 18.4A8 8 0 0 1 16.8 5.6z';
  const [top, bottom] = [circle(12, 7, 1.7), circle(12, 17, 1.7)];
  return {
    body: [circle(12, 12, 10)],
    solid: [dark + bottom, top],
    selected: { dots: [light, bottom], solid: [top] },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'yin yang', 'yin and yang', 'balance', 'harmony', 'taoism', 'tao', 'duality', 'opposites',
    'two halves', 'eastern philosophy', 'meditation', 'inner peace', 'tai chi', 'feng shui',
    'life balance', 'black and white circle', 'two teardrops', 'dot in each half', 'good and evil',
    'chinese philosophy', 'half black half white', 'martial arts school', 'circle split by curve',
    'balance symbol black white',
  ],
  tr: [
    'yin yang', 'yin ile yang', 'denge', 'uyum', 'tao', 'taoizm', 'zıtların birliği', 'iki yarım',
    'doğu felsefesi', 'zen', 'iç huzur', 'ruhsal denge', 'feng shui', 'iyi ve kötü', 'tai chi',
    'yaşam dengesi', 'siyah beyaz daire', 'iki damla iç içe', 'içinde noktalı siyah beyaz',
    'karşıtlık', 'uzak doğu felsefesi', 'çin felsefesi', 'meditasyon', 'yoga salonu',
    'iki zıt bir arada', 'siyahta beyaz nokta', 'iki renkli dönen daire', 'kıvrımla bölünmüş daire',
    'karşıtların birliği',
  ],
};
