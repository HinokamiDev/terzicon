import { ellipse } from '#draw';

export const about = {
  name: { en: 'Alien', tr: 'Uzaylı' },
  topic: 'Games and culture',
  sectors: ['books', 'education'],
  words: {
    en: ['extraterrestrial', 'martian', 'space creature'],
    tr: ['dünya dışı varlık', 'marslı', 'uzaylı yüzü'],
  },
};

/** Wide skull, narrow chin and two big slanted eyes. */
export function draw() {
  return {
    body: [
      'M12 2C17.8 2 21.4 5.8 21.4 10.6C21.4 16 15.4 22 12 22C8.6 22 2.6 16 2.6 10.6C2.6 5.8 6.2 2 12 2z',
    ],
    dots: [ellipse(2.9, 1.75, 42, 8.2, 11.6), ellipse(2.9, 1.75, -42, 15.8, 11.6)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'alien', 'alien face', 'extraterrestrial', 'martian', 'space creature', 'little green man',
    'invader', 'sci fi', 'science fiction', 'life on other planets', 'being from space',
    'big eyed head', 'first contact', 'alien invasion', 'strange visitor', 'big black eyes',
    'green little man', 'visitor from another planet', 'large head creature', 'almond eyed face',
    'sci fi character', 'not from earth', 'we come in peace', 'roswell',
  ],
  tr: [
    'uzaylı', 'uzaylı kafası', 'dünya dışı varlık', 'marslı', 'yeşil adam', 'büyük gözlü kafa',
    'bilim kurgu', 'başka gezegenden gelen', 'uzaydan gelen', 'uzaylı istilası', 'uzaylı maskesi',
    'yabancı yaşam', 'uzaylı oyunu', 'bizden değil', 'kocaman siyah gözlü kafa',
    'yeşil kafalı yaratık', 'büyük başlı küçük adam', 'başka gezegenden gelen canlı',
    'uzaydan gelen yaratık', 'badem gözlü yüz', 'evini arayan uzaylı', 'bizi ziyaret eden yabancı',
    'uzayda yaşam var mı', 'bilim kurgu karakteri', 'oval kafa iri göz', 'dünyalı olmayan',
  ],
};
