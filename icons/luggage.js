import { evenRadius, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Luggage', tr: 'Valiz' },
  topic: 'Travel',
  sectors: ['fashion', 'travel'],
  words: {
    en: ['suitcase', 'baggage', 'trip', 'vacation'],
    tr: ['bavul', 'bagaj', 'tatil çantası', 'yolculuk'],
  },
  aliases: { sfSymbols: ['suitcase', 'suitcase.rolling'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(4.4, 6.4, 15.2, 13.4), evenRadius(p, 2.6))],
    details: ['M9.4 10V16.2M14.6 10V16.2'],
    lines: [
      line(
        [
          [9, 6.8],
          [9, 2 + half],
          [15, 2 + half],
          [15, 6.8],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    solid: [
      path(rect(6.4, 19.6, 2.6, 2.4), noRadius(p)),
      path(rect(15, 19.6, 2.6, 2.4), noRadius(p)),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lost my suitcase', 'how many kilos allowed', 'packing for holiday', 'what to pack',
    'bag with wheels', 'going on a trip', 'holiday', 'travel packages', 'left luggage', 'my trips',
    'bag with handle', 'cabin bag', 'luggage', 'suitcase', 'baggage', 'travel bag', 'trolley case',
    'baggage allowance', 'carry on', 'checked bag', 'packing', 'trip', 'vacation',
    'rolling suitcase',
  ],
  tr: [
    'tatile çıkıyoruz', 'yola çıkacağım', 'yanıma ne almalıyım', 'bavulum kayboldu',
    'kaç kilo bagaj', 'tekerli bavul', 'çekçekli çanta', 'içine kıyafet konan', 'saplı büyük çanta',
    'seyahatlerim', 'seyahat paketleri', 'tatil planla', 'emanet dolabı', 'gezi hazırlığı', 'valiz',
    'bavul', 'bagaj', 'seyahat çantası', 'tekerlekli çanta', 'tatile gidiyorum', 'yolculuk',
    'bagaj hakkı', 'kabin bagajı', 'bavul hazırlamak', 'otele yerleşmek', 'emanet bagaj',
    'havalimanı bagajı', 'eşyalarımı taşı', 'ek bagaj',
  ],
};
