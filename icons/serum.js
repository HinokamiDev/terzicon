import { drop, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Serum', tr: 'Serum' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['dropper bottle', 'face serum', 'skin oil'],
    tr: ['damlalıklı şişe', 'cilt serumu', 'bakım yağı', 'yüz serumu'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(5.4, 10.8, 13.2, 11.2), evenRadius(p, 2.6))],
    solid: [
      path(rect(10, 2, 4, 5.4, { radius: 1.8 }), p),
      path(rect(8, 6.8, 8, 2.8), evenRadius(p, 0.8)),
    ],
    dots: [drop(12, 13.4, 1.05)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'skin serum', 'ampoule', 'vitamin c serum', 'hyaluronic acid', 'hair serum',
    'bottle with pipette', 'small glass bottle', 'essential oil', 'beard oil', 'anti ageing drops',
    'facial oil', 'concentrate', 'essence', 'skincare routine', 'dark spot treatment', 'glow drops',
    'lash serum', 'drop on face', 'skincare bottle',
  ],
  tr: [
    'cilt bakım serumu', 'ampul', 'c vitamini serumu', 'hyaluronik asit', 'saç serumu',
    'damlalı kozmetik şişesi', 'küçük cam şişe', 'pipetli şişe', 'yüze damlatılan', 'leke bakımı',
    'kırışıklık karşıtı damla', 'yoğun bakım özü', 'esans', 'cilt özü', 'sakal yağı', 'retinol',
    'gül yağı şişesi', 'uçucu yağ', 'bakım damlası', 'yaşlanma karşıtı', 'ışıltı veren bakım',
    'cilt bakım rutini', 'kirpik serumu', 'tonik sonrası', 'damlayla sürülen', 'serumlar',
  ],
};
