import { circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Belt', tr: 'Kemer' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: { en: ['buckle', 'leather belt', 'waist belt'], tr: ['toka', 'deri kemer', 'bel kemeri'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    // The strap runs through the buckle; the pin of the buckle lies on top.
    body: [
      path(
        [
          [2, 7.4, 0.5],
          [19.2, 7.4, 1.4],
          [22, 12, 0.6],
          [19.2, 16.6, 1.4],
          [2, 16.6, 0.5],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [
      path(rect(4.4 + half, 4 + half, 8.4 - p.weight, 16 - p.weight), evenRadius(p, 1.8)),
      `M${round(4.4 + half)} 12H${round(12.8 - half)}`,
    ],
    dots: [circle(16.8, 12, 1.4)],
    gap: ['M4.4 0H12.8V24H4.4z'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'belts', 'trouser belt', 'pants belt', 'mens belt', 'womens belt', 'waistband strap',
    'strap with a buckle', 'strap with holes', 'holds up your pants', 'waist accessory',
    'dress belt', 'suit belt', 'fabric belt', 'skinny belt', 'wide belt', 'ratchet belt', 'sash',
    'belt styles', 'clothing accessory for the waist',
  ],
  tr: [
    'pantolon kemeri', 'erkek kemeri', 'kadın kemeri', 'kayış', 'bel kayışı', 'kuşak',
    'tokalı kayış', 'delikli şerit', 'pantolonum düşüyor', 'pantolonu belde tutan şey',
    'bele takılan aksesuar', 'kemer modelleri', 'spor kemer', 'klasik kemer', 'kumaş kemer',
    'elbise kemeri', 'kemer deliği açtırma', 'kemer tokası', 'bel aksesuarı',
    'hakiki deri aksesuar', 'takım elbise kemeri', 'ince kemer', 'kalın kemer', 'otomatik tokalı',
    'bele sıkılan',
  ],
};
