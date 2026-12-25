import { circle } from '#draw';
import { draw as drawHybrid } from './hybrid.js';

export const about = {
  name: { en: 'Moisture', tr: 'Nem' },
  label: { en: 'Moisture and dust', tr: 'Nem ve toz' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'electronics', 'health'],
  words: {
    en: ['humidity', 'dust', 'moisture and dust'],
    tr: ['nemlenme', 'tozlanma', 'toz', 'rutubet'],
  },
};

export function draw(p) {
  return {
    body: [drawHybrid(p).body[0]],
    solid: [circle(17.2, 8, 1.5), circle(20.6, 12, 1.5), circle(17.2, 16, 1.5)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'moisture', 'humidity', 'water drop', 'droplet', 'damp', 'wet', 'liquid', 'dust',
    'water damage', 'liquid contact', 'condensation', 'drop', 'phone fell in water',
    'spilled water on it', 'mold on wall', 'is it waterproof', 'raindrop', 'tear shape', 'leak',
    'moisturizer', 'foggy glass', 'dry skin', 'sweat', 'water in the air',
  ],
  tr: [
    'nem', 'rutubet', 'damla', 'su damlası', 'nemlenme', 'tozlanma', 'toz', 'ıslaklık', 'sıvı',
    'su teması', 'nem oranı', 'buğulanma', 'ıslandı', 'damlacıklar', 'duvar küflendi',
    'telefon suya düştü', 'terledi cam', 'üstüne su döküldü', 'suya dayanıklı mı', 'yağmur',
    'gözyaşı', 'yaş', 'su kaçırıyor', 'kuru kalsın', 'cildim kurudu', 'nemlendirici',
    'ev rutubet kokuyor', 'çiy', 'sızıntı', 'havadaki su miktarı',
  ],
};
