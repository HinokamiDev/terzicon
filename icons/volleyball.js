import { circle, rotatePath } from '#draw';

export const about = {
  name: { en: 'Volleyball', tr: 'Voleybol' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: { en: ['volleyball ball', 'spike'], tr: ['voleybol topu', 'filenin sultanları', 'smaç'] },
  aliases: { sfSymbols: ['volleyball'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: [0, 120, 240].flatMap((a) =>
      [
        'M12 12C11.6 7.6 14 4 18.6 3.6',
        ...(p.simple ? [] : ['M16 10.4C16.4 8.4 18.4 7 21.4 7.6']),
      ].map((d) => rotatePath(d, a)),
    ),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'volleyball', 'beach volleyball', 'volley', 'ball', 'net sport', 'spike', 'team sport', 'match',
    'summer game', 'indoor sport', 'serve', 'sports', 'hit ball over the net', 'game on the sand',
    'my daughter plays volleyball', 'setter', 'libero', 'bump set spike', 'block at the net',
    'v ball', 'volleyball club', 'court rental', 'volleyball lessons', 'six players a side',
  ],
  tr: [
    'voleybol', 'voleybol topu', 'plaj voleybolu', 'filede oyun', 'smaç', 'file', 'voleybol maçı',
    'takım sporu', 'salon sporu', 'top', 'yaz sporu', 'manşet pas', 'servis atışı', 'spor kulübü',
    'kumsalda oynanan top', 'elle filenin üstünden atılan', 'kızım voleybola başlayacak',
    'voleybol kursu', 'voley', 'volleybol', 'pasör', 'blok yapmak', 'parmak pas',
    'sahada altı kişi', 'üç renkli çizgili top', 'okul takımı', 'voleybol sahası kiralama',
    'voleybol antrenmanı', 'sultanlar ligi',
  ],
};
