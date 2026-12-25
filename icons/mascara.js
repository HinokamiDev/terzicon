import { path, rect } from '#draw';

export const about = {
  name: { en: 'Mascara', tr: 'Maskara' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['makeup', 'lash', 'cosmetics', 'eye makeup'],
    tr: ['rimel', 'makyaj', 'kirpik', 'göz makyajı', 'kozmetik'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const bottle = path(rect(13, 13.5, 8, 8.5, 0.8), p);
  return {
    body: [bottle],
    lines: [path(rect(3 + half, 10.5 + half, 8 - p.weight, 11.5 - p.weight, 0.7), p)],
    solid: [
      path(
        [
          [5.25, 6.5, 0.4],
          [8.75, 6.5, 0.4],
          [8.75, 11, 0],
          [5.25, 11, 0],
        ],
        p,
      ),
    ],
    fineLines: [
      p.simple
        ? 'M15.6 3.2h2.8M14 6.2h6M14.6 9.4h4.8'
        : 'M15.75 3.1h2.5M14.75 5h4.5M14.25 7.25h5.5M14.5 9.5h5',
      'M17 3.2V14',
    ],
    selected: { body: [bottle, path(rect(3, 10.5, 8, 11.5, 0.7), p)], lines: null },
  };
}

export const options = { maxWeight: 1.9, tintOutline: (shape) => shape.lines };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mascara', 'eyelash', 'lashes', 'eye makeup', 'mascara wand', 'lash brush',
    'volumizing mascara', 'lengthening mascara', 'cosmetics tube', 'eye cosmetics', 'lash makeup',
    'mascara tube', 'longer lashes', 'make my eyes pop', 'waterproof lashes',
    'black stuff for lashes', 'spiral brush', 'no clumps', 'curl my lashes', 'eye brush tube',
    'thicker eyelashes', 'smudge proof eye makeup', 'darken lashes', 'lash product',
  ],
  tr: [
    'maskara', 'rimel', 'kirpik', 'kirpik boyası', 'göz makyajı', 'kirpik fırçası',
    'maskara fırçası', 'rimel sürmek', 'kirpikleri uzat', 'hacimli kirpik',
    'kirpik dolgunlaştırıcı', 'siyah rimel', 'göz kozmetiği', 'kirpiklerim gür görünsün',
    'makyaj tüpü', 'kirpiklerim kısa', 'kirpiklerim belli olsun', 'gözler büyük görünsün',
    'akmayan rimel', 'suya dayanıklı rimel', 'topaklanmayan', 'kirpiğe sürülen siyah',
    'kıvrık kirpik', 'kirpik kıvırıcı', 'göze sürülen fırçalı şey', 'fırçalı tüp',
    'bakışları belirginleştir', 'göz için boya', 'uzun kirpik istiyorum', 'rastık',
    'kirpik maskarası bul',
  ],
};
