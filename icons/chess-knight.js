import { circle, ground } from '#draw';

export const about = {
  name: { en: 'Chess knight', tr: 'Satranç atı' },
  topic: 'Games and culture',
  sectors: ['books', 'software'],
  words: {
    en: ['knight piece', 'horse piece', 'tactics'],
    tr: ['at', 'at taşı', 'taktik'],
  },
};

/** Same foot as the rook, under the head of a horse. */
export function draw(p) {
  return {
    body: [
      'M6.6 18.2C6.8 15 10.8 14.4 11.2 11.2C10 12.2 8.8 12.2 7.8 12.6L6.6 13.6C5 14.2 2.8 12.6 3.2 10.4L5.8 6.2C6.8 4.9 8 4.4 9.2 4.1L9.8 2L13 3.8C18.4 5.4 19.4 11.4 17.4 18.2z',
    ],
    dots: p.simple ? [] : [circle(9.6, 8, 1)],
    lines: [ground(p, 3.6, 20.4)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chess knight', 'chess', 'knight', 'chess piece', 'horse head', 'horse chess piece',
    'l shaped move', 'jumps over pieces', 'play chess', 'tactics', 'smart move', 'chess club',
    'gambit', 'chess logo', 'fork in chess', 'strategy consulting', 'outsmart', 'chess course',
    'horse on a board', 'checkmate plan', 'two and one move', 'strategic thinking', 'think ahead',
    'black knight', 'chess lessons for kids', 'lost my knight', 'board strategy', 'mind sport',
    'chess set', 'grandmaster', 'cavalry piece',
  ],
  tr: [
    'satranç atı', 'satranç', 'at taşı', 'satranç taşı', 'at başı', 'at kafası', 'masa oyunu',
    'satranç oyna', 'taktik', 'zekice hamle', 'zekâ oyunu', 'satranç turnuvası', 'l hamlesi',
    'taşların üstünden atlayan', 'satranç dersi', 'at çatalı', 'satranç kursu',
    'stratejik düşünmek', 'atla şah çekmek', 'at oynamak', 'l çizen taş', 'şahmat', 'at fedası',
    'açılış teorisi', 'zihin sporu', 'satranç kulübü', 'çocuklar için satranç',
    'danışmanlık firması logosu', 'rakibi köşeye sıkıştır', 'kara şövalye', 'atı yedim',
    'satranç takımı', 'akıl oyunları', 'plan yapmak',
  ],
};
