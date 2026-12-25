import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Jewelry', tr: 'Mücevher' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['jewellery', 'diamond', 'gem', 'precious stone', 'ring', 'necklace'],
    tr: ['elmas', 'pırlanta', 'takı', 'değerli taş', 'yüzük', 'kolye'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [6.4, 3.2, 0.7],
          [17.6, 3.2, 0.7],
          [22.2, 9.4, 0.5],
          [12, 21.8, 0.6],
          [1.8, 9.4, 0.5],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: p.simple ? ['M2 9.4H22'] : ['M2 9.4H22', 'M8.4 9.4L12 20M15.6 9.4L12 20'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'going to propose', 'engagement ring', 'sparkly stone', 'shiny expensive stone', 'carat',
    'bling', 'earrings', 'bracelet', 'vip member', 'jeweller', 'ruby emerald', 'wedding ring',
    'gem', 'diamond', 'jewel', 'gemstone', 'precious', 'jewelry', 'pro plan', 'luxury',
    'engagement', 'brilliant', 'crystal',
  ],
  tr: [
    'evlenme teklif edeceğim', 'sevgilime yüzük', 'parmağa takılan taş', 'ışıl ışıl taş',
    'çok kıymetli', 'tektaş', 'küpe bileklik', 'ziynet eşyası', 'cevahir', 'karat', 'zümrüt yakut',
    'nişan yüzüğü', 'vip üye', 'seçkin üyelik', 'altın gümüş takı', 'elmas', 'pırlanta', 'mücevher',
    'değerli taş', 'kıymetli', 'kuyumcu', 'takı', 'premium üyelik', 'özel paket', 'parlak taş',
    'evlilik teklifi', 'nişan', 'lüks', 'ayrıcalık', 'cevher', 'premium',
  ],
};
