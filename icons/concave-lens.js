import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Concave lens', tr: 'Iraksak mercek' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['diverging lens', 'biconcave lens', 'optics'],
    tr: ['içbükey mercek', 'kalın kenarlı mercek', 'ışığı dağıtan mercek'],
  },
};

/** Thin in the middle: parallel light spreads out. */
export function draw(p) {
  const inset = capInset(p) * 0.65;
  const start = round(2 + inset);
  const end = round(22 - inset);
  const rays = p.simple ? [-1, 1] : [-1, 0, 1];
  return {
    body: ['M4.4 2H15.6A21 21 0 0 0 15.6 22H4.4A21 21 0 0 0 4.4 2z'],
    fineLines: [
      rays.map((side) => `M${start} ${12 + 5 * side}H7`).join(''),
      rays.map((side) => `M13 ${12 + 5 * side}L${end} ${12 + 9 * side}`).join(''),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'concave lens', 'diverging lens', 'biconcave', 'spread light', 'optics', 'physics class',
    'light rays', 'rays spread out', 'refraction', 'light bends outward', 'virtual image',
    'thin in the middle', 'science lesson', 'lens diagram', 'nearsighted glasses', 'myopia lens',
    'curved inward', 'minus lens', 'divergent lens', 'makes things look smaller', 'shortsighted',
    'myopic', 'thick at the edges', 'caves in on both sides', 'door peephole glass',
    'negative focal length', 'light spreading glass', 'cant see far away', 'plano concave',
    'ray diagram',
  ],
  tr: [
    'ıraksak mercek', 'içbükey mercek', 'kalın kenarlı mercek', 'ışığı dağıtan mercek',
    'ışık kırılması', 'ışınlar dağılıyor', 'optik', 'fizik dersi', 'fen bilimleri',
    'mercekler konusu', 'ortası ince mercek', 'miyop gözlüğü', 'uzağı göremeyenlere',
    'sanal görüntü', 'ışığın kırılması', 'mercek deneyi', 'içe çukur cam', 'ışın çizimi',
    'eksi numara cam', 'ince ortalı mercek', 'konkav', 'konkav mercek', 'uzağı göremiyorum gözlüğü',
    'kenarı kalın ortası ince', 'sekizinci sınıf mercekler', 'ışığı açan cam', 'yayılan ışınlar',
    'görüntüyü küçülten cam', 'fen testi mercek sorusu', 'iki yanı oyuk cam', 'kapı dürbünü camı',
    'uzak gözlüğü', 'odak uzaklığı ıraksak', 'geometrik optik', 'kum saati gibi cam',
  ],
};
