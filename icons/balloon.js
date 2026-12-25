import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Balloon', tr: 'Balon' },
  topic: 'Games and culture',
  sectors: ['baby', 'food'],
  words: {
    en: ['party', 'birthday', 'celebration'],
    tr: ['parti', 'doğum günü', 'kutlama', 'şenlik'],
  },
  aliases: { sfSymbols: ['balloon'] },
};

export function draw(p) {
  return {
    body: [
      'M12 2A7.4 7.4 0 0 1 19.4 9.4C19.4 13.4 15.6 17 12 17S4.6 13.4 4.6 9.4A7.4 7.4 0 0 1 12 2z',
    ],
    details: p.simple ? null : ['M12 5.6A3.8 3.8 0 0 1 15.8 9.4'],
    lines: [`M12 18.4C12 20.4 13.6 20.4 13.6 ${round(22.4 - capInset(p))}`],
    solid: [
      path(
        [
          [12, 16],
          [13.8, 19],
          [10.2, 19],
        ],
        evenRadius(p, 0.4),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'planning a kids party', 'throw a party', 'floats on a string', 'filled with air',
    'pops with a needle', 'party supplies', 'surprise', 'hooray', 'event planning', 'baby shower',
    'anniversary sale', 'congrats party', 'balloon', 'balloons', 'party balloon',
    'birthday balloon', 'red balloon', 'helium balloon', 'party decoration', 'balloon on a string',
    'inflate', 'birthday party', 'festive', 'grand opening',
  ],
  tr: [
    'çocuğumun partisi var', 'sürpriz yapacağım', 'iple tutulan', 'havada uçan yuvarlak',
    'patlayan şey', 'içi hava dolu', 'kutlama var', 'mutlu yıllar', 'organizasyon',
    'parti malzemeleri', 'yıl dönümümüze özel', 'hoş geldin bebek', 'açılışa özel', 'eğlence',
    'sürpriz indirim', 'balon', 'uçan balon', 'kırmızı balon', 'doğum günü balonu', 'parti balonu',
    'ipli balon', 'şişirilen balon', 'parti süsü', 'balon süsleme', 'helyum balonu', 'doğum günü',
    'şenlik', 'çocuk balonu', 'balon şişir', 'açılış balonları',
  ],
};
