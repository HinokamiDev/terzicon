import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Convex lens', tr: 'Yakınsak mercek' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['converging lens', 'focal point', 'optics'],
    tr: ['dışbükey mercek', 'ince kenarlı mercek', 'odak noktası'],
  },
};

/** Thick in the middle: parallel light meets in one point. */
export function draw(p) {
  const start = round(2 + capInset(p) * 0.65);
  const rays = p.simple ? [7, 17] : [7, 12, 17];
  return {
    body: ['M8.6 2H11.4A15.7 15.7 0 0 1 11.4 22H8.6A15.7 15.7 0 0 1 8.6 2z'],
    fineLines: [
      rays.map((y) => `M${start} ${y}H6`).join(''),
      rays.map((y) => `M13.8 ${y}L20.4 12`).join(''),
    ],
    solid: [circle(20.4, 12, 1.6)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'convex lens', 'converging lens', 'focal point', 'focal length', 'focus light', 'optics',
    'physics class', 'light rays', 'rays meet', 'refraction', 'light bends', 'magnifying lens',
    'biconvex', 'burning glass', 'science lesson', 'thick in the middle', 'lens diagram',
    'farsighted glasses', 'makes things bigger', 'start fire with sun', 'bulging glass', 'eye lens',
    'cant see up close', 'reading glasses lens', 'camera optics', 'light meets at a point',
    'plus lens', 'loupe', 'curved glass',
  ],
  tr: [
    'yakınsak mercek', 'dışbükey mercek', 'ince kenarlı mercek', 'odak noktası', 'odak uzaklığı',
    'ışığı toplayan mercek', 'ışık kırılması', 'ışınlar birleşiyor', 'optik', 'fizik dersi',
    'fen bilimleri', 'mercekler konusu', 'ortası kalın mercek', 'büyüteç camı', 'ışığın kırılması',
    'hipermetrop gözlüğü', 'kâğıt yakan mercek', 'mercek deneyi', 'ışın çizimi', 'büyüten cam',
    'pertavsız', 'yakını göremiyorum', 'ortası şişkin cam', 'güneşle ateş yakmak', 'göz merceği',
    'mikroskop camı', 'lens', 'toplayıcı mercek', 'optisyen', 'fizik ışın sorusu', 'kamera merceği',
    'mercek numarası', 'gözlük camı kesimi', 'iki tarafı bombeli cam', 'adese',
  ],
};
