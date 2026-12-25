import { evenRadius, ground, path, rect } from '#draw';

export const about = {
  name: { en: 'High-speed train', tr: 'Hızlı tren' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['bullet train', 'fast train', 'express train'],
    tr: ['yüksek hızlı tren', 'süratli tren', 'ekspres tren'],
  },
};

export function draw(p) {
  return {
    body: ['M2 3H8.6C14 3 18.8 7.2 21.4 11.8C22.8 14.4 21.4 16.6 18.8 16.6H2z'],
    details: ['M12.4 2.6V9.8H20.2'],
    dots: [path(rect(5, 7, 4.4, 3.2), evenRadius(p, 0.6))],
    lines: [ground(p, 2, 22, 21.4)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'high speed train', 'express', 'railway', 'intercity train', 'train ticket', 'rapid rail',
    'rail travel', 'aerodynamic train', 'speed rail', 'pointed nose train', 'city to city by train',
    'faster than driving', 'train station', 'streamlined train', 'window seat on train',
    'high speed line', 'high speed rail ticket', 'shinkansen', 'cross country fast train',
    '300 kilometers per hour', 'long nose train', 'book a train seat', 'maglev',
    'rail trip between cities', 'quicker than the bus', 'fastest way by land', 'sleek white train',
    'train like a bullet',
  ],
  tr: [
    'hızlı tren', 'sivri burunlu tren', 'demiryolu', 'şehirler arası tren', 'tren bileti',
    'raylı ulaşım', 'gar', 'hızlı ulaşım', 'aerodinamik tren', 'tren seferi', 'trenle git',
    'tren kaçta kalkıyor', 'hızlı tren bileti', 'tren garı', 'uçak yerine tren',
    'şehirden şehire trenle', 'vagon ve koltuk seçimi', 'saatte üç yüz kilometre', 'yht',
    'ankara eskişehir tren', 'hızlı tren hattı', 'şinkansen', 'uzun burunlu tren',
    'otobüse binmek istemiyorum', 'mermi tren', 'saatte iki yüz elli', 'ekspres',
    'hayli hızlı giden tren', 'tren rezervasyonu', 'koltuklu şehirler arası', 'demiryolu yolculuğu',
    'süper hızlı ulaşım', 'peronda bekleyen beyaz tren',
  ],
};
