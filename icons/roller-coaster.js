import { capInset, evenRadius, movePath, path, rect, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Roller coaster', tr: 'Hız treni' },
  topic: 'Games and culture',
  sectors: ['travel', 'baby'],
  words: {
    en: ['coaster', 'thrill ride', 'amusement park'],
    tr: ['lunapark treni', 'adrenalin', 'eğlence parkı'],
  },
};

/** The train in the first drop, seen from the side. */
export function draw(p) {
  const c = capInset(p);
  // The car is drawn level and then laid on the slope.
  const car = (data) => movePath(rotatePath(data, 48), 1.2, 0.2);
  const foot = round(22 - c * 0.7);
  return {
    lines: [
      `M${round(2 + c)} 8C3.4 6 5.4 5.4 7 6.6C10.4 9.2 11.4 18.6 17.2 18.6C19.4 18.6 20.8 17.4 ${round(22 - c * 0.7)} 15.6`,
    ],
    fineLines: p.simple
      ? [`M6 7V${foot}`]
      : [`M5 7V${foot}`, `M9.4 10V${foot}`, `M13.8 17.4V${foot}`],
    solid: [
      car(path(rect(7.4, 6.4, 9.2, 3.8), evenRadius(p, 1.2))),
      car('M8.2 4A1.6 1.6 0 0 1 11.4 4A1.6 1.6 0 0 1 8.2 4z'),
      car('M12.6 4A1.6 1.6 0 0 1 15.8 4A1.6 1.6 0 0 1 12.6 4z'),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'coaster', 'amusement park', 'theme park', 'funfair', 'ride', 'thrill ride', 'adrenaline',
    'ups and downs', 'attraction', 'fairground', 'carnival', 'entertainment', 'roller coaster',
    'scary ride', 'emotional rollercoaster', 'big drop', 'hands in the air', 'scream', 'park rides',
    'loop the loop', 'stomach dropped', 'height restriction', 'up and down tracks',
    'upside down train', 'hold on tight', 'thrill seekers', 'rickety wooden coaster', 'mood swings',
    'my heart was racing', 'fast track pass', 'screaming on a ride',
  ],
  tr: [
    'hız treni', 'roller coaster', 'lunapark', 'eğlence parkı', 'lunapark treni', 'tema parkı',
    'adrenalin', 'heyecan', 'iniş çıkış', 'raylı eğlence', 'takla atan tren', 'dalgalı ray',
    'çığlık çığlığa', 'inişli çıkışlı', 'korkutan alet', 'midem kalktı', 'lunapark aletleri',
    'raylı tren', 'rolır kostır', 'rulır kostır', 'roller koster', 'trenin tepeden inişi',
    'içim kalktı', 'kalbim ağzıma geldi', 'baş aşağı giden tren', 'emniyet barını indir',
    'boy sınırı', 'hayatım iniş çıkışlarla dolu', 'heyecan arayanlar', 'vagon hızla düşüyor',
    'piyasalar dalgalı',
  ],
};
