import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Toilet', tr: 'Klozet' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['toilet seat', 'toilet bowl', 'wc', 'bathroom fixture', 'flush'],
    tr: ['alafranga tuvalet', 'banyo klozeti', 'sifon'],
  },
  aliases: { sfSymbols: ['toilet'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [3.4, 2],
          [9.6, 2],
          [9.6, 11.2, 0],
          [3.4, 11.2, 0],
        ],
        evenRadius(p, 1.4),
      ),
      'M3.4 11.2H21.4C21.4 15 19 17.6 15.6 18.4V22H7.2V18.4C4.8 17.4 3.4 15 3.4 11.2z',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'toilet', 'lavatory', 'loo', 'commode', 'sit down toilet', 'toilet lid', 'cistern',
    'blocked toilet', 'plumber', 'flushing', 'sanitary ware', 'bathroom ceramics',
    'wall hung toilet', 'porcelain throne', 'toilet cleaning', 'replace the toilet', 'water closet',
    'bidet seat', 'running toilet repair', 'western style toilet',
  ],
  tr: [
    'klozet kapağı', 'oturulan tuvalet', 'hela', 'sifon çek', 'tuvalet taşı alafranga', 'rezervuar',
    'asma klozet', 'vitrifiye', 'banyo seramik ürünleri', 'tesisatçı', 'klozet tıkandı',
    'lağım açma', 'klozet montajı', 'engelli klozeti', 'tuvalet kapağı', 'oturmalı tuvalet',
    'taharet musluklu', 'banyo tadilatı', 'klozet takımı', 'sifon bozuldu', 'su kaçırıyor tuvalet',
    'porselen oturak', 'tuvalet temizliği', 'ayakyolu', 'kapaklı klozet', 'klozet değişimi',
  ],
};
