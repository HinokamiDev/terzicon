import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Sandwich', tr: 'Sandviç' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['toast', 'sub', 'snack', 'lunch'],
    tr: ['tost', 'ara öğün', 'ekmek arası', 'atıştırmalık'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    body: [
      path(
        [
          [12, 1.8, 1.4],
          [22, 10.4],
          [2, 10.4],
        ],
        evenRadius(p, 1.2),
      ),
      path(rect(2, 16.6, 20, 5.6), evenRadius(p, 1.8)),
    ],
    lines: [
      `M${round(2 + c)} 13.8C${round(3.4 + c * 0.7)} 12.6 5 12.6 6.8 13.6S10.2 14.8 12 13.6S15.4 12.4 17.2 13.6S${round(20.6 - c * 0.7)} 14.6 ${round(22 - c)} 13.4`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sandwich', 'sub', 'club sandwich', 'snack', 'lunch', 'meal', 'bread', 'deli', 'toastie',
    'lunch break', 'takeaway food', 'panini', 'two slices of bread', 'packed lunch', 'blt',
    'sarnie', 'hoagie', 'baguette', 'ham and cheese', 'grab and go', 'cafe menu', 'quick bite',
    'sandwich shop', 'wrap',
  ],
  tr: [
    'sandviç', 'tost ekmeği', 'ekmek arası', 'soğuk sandviç', 'atıştırmalık', 'öğle yemeği', 'büfe',
    'üçgen sandviç', 'hafif yemek', 'kahvaltı', 'ayaküstü yemek', 'kulüp sandviç', 'hazır yemek',
    'acıktım', 'yemek molası', 'fast food', 'sandöviç', 'sandeviç', 'karnım aç hızlı bir şey',
    'kumru', 'ayvalık tostu', 'bazlama arası', 'kaşarlı salamlı', 'okula ekmek arası',
    'kahvaltıda tost', 'iki dilim ekmek arası', 'sandviç ekmeği', 'bistro menü', 'kafe menüsü',
    'öğle arası atıştır', 'ton balıklı',
  ],
};
