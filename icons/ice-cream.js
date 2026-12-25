import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Ice cream', tr: 'Dondurma' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['cone', 'frozen dessert', 'gelato'], tr: ['külah', 'soğuk tatlı', 'yaz tatlısı'] },
};

export function draw(p) {
  return {
    body: [
      'M6.4 12.2A2.3 2.3 0 0 1 5.2 8A6.9 6.9 0 0 1 18.8 8A2.3 2.3 0 0 1 17.6 12.2z',
      path(
        [
          [6.6, 12.2, 0],
          [17.4, 12.2, 0],
          [12, 22.4, 0.5],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    selected: {
      details: ['M3 13H21'],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'its too hot', 'something cold and sweet', 'melts quickly', 'you lick it', 'vanilla',
    'two scoops', 'waffle cone', 'ice cream truck', 'popsicle', 'soft serve', 'kids treat',
    'beach snack', 'ice cream', 'gelato', 'ice cream scoop', 'sundae', 'cup of ice cream',
    'frozen dessert', 'cold sweet', 'ice cream shop', 'frozen yogurt', 'summer treat', 'scoops',
    'ice cream bowl',
  ],
  tr: [
    'çok sıcak bunaldım', 'serin bir şey istiyorum', 'çocuk ağlıyor dondurma istiyor',
    'üstünde top olan külah', 'yalayarak yenen', 'çabuk eriyen', 'buzlu tatlı', 'vanilyalı',
    'çikolatalı top', 'yazın yenen', 'soğuk zincir ürünü', 'plajda yenen', 'roma dondurması',
    'dondurma', 'kupta dondurma', 'dondurma topu', 'kase dondurma', 'top dondurma', 'soğuk tatlı',
    'dondurmacı', 'maraş dondurması', 'yaz tatlısı', 'serinletici', 'dondurulmuş tatlı',
    'kremalı tatlı', 'külahta dondurma', 'dondurma çeşitleri', 'canım tatlı çekti',
  ],
};
