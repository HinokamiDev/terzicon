import { circle, path } from '#draw';

export const about = {
  name: { en: 'Van', tr: 'Van' },
  hint: { en: 'The commercial vehicle itself.', tr: 'Ticari aracın kendisi.' },
  topic: 'Vans and cargo',
  sectors: ['automotive', 'logistics'],
  words: {
    en: ['panel van', 'commercial vehicle', 'delivery van'],
    tr: ['panelvan', 'ticari araç', 'minibüs'],
  },
  aliases: { sfSymbols: ['box.truck'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 3.6],
          [15.4, 3.6, 0.8],
          [20.2, 11.2, 0.6],
          [22, 13, 0.6],
          [22, 18],
          [2, 18],
        ],
        p,
      ),
    ],
    lines: [circle(6.4, 18, 3 - p.weight / 2), circle(17.4, 18, 3 - p.weight / 2)],
    details: [p.simple ? 'M14.4 7.4V11.2H20.2' : 'M14.6 6.8V11.2H20.2'],
    gap: [circle(6.4, 18, 4), circle(17.4, 18, 4)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'panel van', 'commercial vehicle', 'delivery van', 'cargo van', 'light commercial',
    'utility vehicle', 'minibus', 'work van', 'transporter', 'business vehicle',
    'car for my business', 'carry goods', 'tradesman vehicle', 'sliding door vehicle',
    'plumber car', 'boxy vehicle', 'florist vehicle', 'fleet vehicle', 'small lorry',
    'move furniture in', 'people carrier', 'windowless vehicle',
  ],
  tr: [
    'van', 'panelvan', 'ticari araç', 'minibüs', 'hafif ticari', 'minivan', 'kapalı kasa',
    'yük aracı', 'servis aracı', 'esnaf arabası', 'ticari modeller', 'kamyonet',
    'yük taşıyan araba', 'kargo tipi araç', 'dükkana araç lazım', 'mal taşıyacağım araba',
    'işyerim için araba', 'kombi', 'arkası kapalı araba', 'pikap değil kapalı', 'çiçekçi arabası',
    'tesisatçının arabası', 'sürgü kapılı araç', 'filo aracı', 'esnafa uygun', 'koltuksuz arka',
    'okul servisi', 'küçük kamyon', 'toptancı arabası', 'ticari araçlarımız',
  ],
};
