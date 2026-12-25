import { circle, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Train', tr: 'Tren' },
  topic: 'Vans and cargo',
  sectors: ['automotive', 'logistics'],
  words: { en: ['rail', 'subway', 'railway'], tr: ['raylı sistem', 'metro', 'demiryolu'] },
  aliases: { sfSymbols: ['tram'] },
};

export function draw(p) {
  return {
    body: [path(rect(4.6, 2, 14.8, 16.8), p)],
    details: ['M4.6 10.6H19.4'],
    dots: [circle(8.4, 14.6, 1.25), circle(15.6, 14.6, 1.25)],
    lines: [
      `M8.2 18.4L${p.roundCaps ? 5.8 : 5.6} ${p.roundCaps ? round(22 - p.weight / 2) : round(22 - p.weight * 0.3)}M15.8 18.4L${p.roundCaps ? 18.2 : 18.4} ${p.roundCaps ? round(22 - p.weight / 2) : round(22 - p.weight * 0.3)}`,
    ],
  };
}

export const options = { maxWeight: 2.4 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'train', 'rail', 'railway', 'railroad', 'subway', 'locomotive', 'tram', 'public transport',
    'rail transport', 'train station', 'commuter', 'underground', 'not coming by car', 'tube',
    'which station', 'choo choo', 'get there by rail', 'platform', 'light rail', 'overground',
    'nearest stop', 'carriage on tracks', 'streetcar', 'rail ticket', 'steam train', 'steam engine',
    'train engine', 'vintage train', 'train museum', 'driving force', 'heritage railway', 'caboose',
  ],
  tr: [
    'tren', 'metro', 'demiryolu', 'raylı sistem', 'vagon', 'lokomotif', 'tramvay', 'banliyö',
    'raylar', 'trenle ulaşım', 'istasyona yakın', 'hızlı tren', 'toplu taşıma', 'tren garı',
    'ray üstünde araç', 'arabayla gelmeyeceğim', 'gara yakın mı', 'kara tren', 'şimendifer',
    'metroyla nasıl gelinir', 'yeraltı treni', 'hangi durakta ineyim', 'raylı ulaşım',
    'hat numarası', 'vagonlu taşıt', 'toplu ulaşımla gel', 'biletle binilen araç',
    'garda buluşalım', 'peron', 'metro durağı', 'buharlı tren', 'buharlı lokomotif', 'eski tren',
    'dumanlı tren', 'tren müzesi', 'nostalji treni', 'katar', 'makinist', 'öncü güç', 'çuf çuf',
    'oyuncak tren',
  ],
};
