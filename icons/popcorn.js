import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Popcorn', tr: 'Patlamış mısır' },
  topic: 'Food and drink',
  sectors: ['books', 'food'],
  words: {
    en: ['cinema snack', 'movie night'],
    tr: ['sinema atıştırmalığı', 'film keyfi', 'cips'],
  },
  aliases: { sfSymbols: ['popcorn'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 10.4],
          [20, 10.4],
          [18, 22],
          [6, 22],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    details: p.simple ? ['M12 10.4V22'] : ['M9.2 10.4L9.8 22M14.8 10.4L14.2 22'],
    solid: [
      circle(6.8, 6.8, 2.6),
      circle(12, 4.6, 2.7),
      circle(17.2, 6.8, 2.6),
      circle(9.6, 7.4, 1.8),
      circle(14.4, 7.4, 1.8),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'popcorn', 'pop corn', 'movie snack', 'cinema', 'movies', 'movie night', 'popcorn bucket',
    'films', 'theater snack', 'showtime', 'popcorn box', 'watch party', 'snack while watching film',
    'striped red white box', 'kernels', 'pops in the pan', 'microwave popcorn', 'caramel corn',
    'salted or sweet', 'concession stand', 'grab some snacks', 'watching the drama', 'kettle corn',
    'cinema menu',
  ],
  tr: [
    'patlamış mısır', 'popkorn', 'mısır patlağı', 'sinema mısırı', 'cin mısırı', 'sinema keyfi',
    'film gecesi', 'film izleme atıştırması', 'çizgili kutu', 'kova mısır', 'film başlıyor',
    'sinema büfesi', 'filmler', 'dizi izlerken yemek', 'patlak mısır', 'film izlerken yenen',
    'sinemaya gidiyoruz', 'tencerede patlayan', 'kızgın yağda patlatılan', 'beyaz tuzlu çerez',
    'kırmızı beyaz çizgili kap', 'papkorn', 'mısır patlatmak', 'mikrodalga mısırı',
    'karamelli mısır', 'vizyondakiler', 'bilet ve mısır menüsü', 'akşama film',
    'çıtır atıştırmalık', 'olayı izliyorum', 'patlangaç mısır',
  ],
};
