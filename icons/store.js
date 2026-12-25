import { line, maxRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Store', tr: 'Mağaza' },
  label: { en: 'Stores', tr: 'Mağazalar' },
  hint: { en: 'The store customers visit.', tr: 'Müşterinin gittiği mağaza.' },
  topic: 'Stores and places',
  sectors: ['core'],
  words: {
    en: ['market', 'shop', 'dealer', 'branch', 'retail', 'pickup', 'showroom', 'stores'],
    tr: [
      'market',
      'dükkân',
      'şube',
      'bayi',
      'yetkili satıcı',
      'mağazadan al',
      'mağazalar',
      'şubelerimiz',
      'takip ettiğim mağazalar',
    ],
  },
  aliases: { sfSymbols: ['storefront'] },
};

export function draw(p, behindSign) {
  const half = p.weight / 2;
  const flat = p.awning === 'flat';
  // Higher behind a sign, so that the sign does not cut into the scallops.
  const hem = (behindSign ? 7.8 : 9) + (p.roundCaps ? 0 : 0.8);
  // Half circles meet in a line without an angle, which needs a round join. Other brands get flatter ones.
  const [r, depth] = p.roundCaps ? [3.33, 3.33] : [3.75, 2.03];
  const awning = flat
    ? path(
        [
          [4.9, 2],
          [19.1, 2],
          [22, 10.3, 0],
          [2, 10.3, 0],
        ],
        p,
      )
    : `M5.9 2h12.2a1.6 1.6 0 0 1 1.5 1.05L22 ${round(hem)}a${r} ${r} 0 0 1-6.66 0a${r} ${r} 0 0 1-6.67 0A${r} ${r} 0 0 1 2 ${round(hem)}L4.4 3.05A1.6 1.6 0 0 1 5.9 2z`;
  // The walls start inside the line of the awning; higher up they would show in the scallops.
  const wallTop = flat ? 10 : hem + (p.roundCaps ? 3.3 : 1.5);
  const walls = line(
    [
      [4 + half, wallTop],
      [4 + half, 22 - half],
      [20 - half, 22 - half],
      ...(behindSign ? [] : [[20 - half, wallTop]]),
    ],
    maxRadius(p, 2),
  );
  const door = line(
    [
      [8.5 + half, 22 - half],
      [8.5 + half, 14.5 + half, 0.6],
      [15.5 - half, 14.5 + half, 0.6],
      [15.5 - half, 22 - half],
    ],
    p,
  );
  const solidTop = flat ? (behindSign ? 12.1 : 11.9) : hem + depth + 1.4;
  return {
    body: [awning],
    details: flat
      ? ['M9.6 2.1L8.75 11M14.4 2.1L15.25 11']
      : [`M9.48 2.1L8.67 ${round(hem + 0.6)}M14.52 2.1L15.33 ${round(hem + 0.6)}`],
    lines: p.simple ? [walls] : [walls, door],
    solid: p.simple
      ? [
          path(
            [
              [9.4, 14.6, 0.6],
              [14.6, 14.6, 0.6],
              [14.6, 22, 0],
              [9.4, 22, 0],
            ],
            p,
          ),
        ]
      : null,
    // Filling only the awning is hard to notice at 16 px, so the selected store fills its walls too.
    selected: {
      body: [awning, path(rect(4, solidTop, 16, 22 - solidTop, 0.6), maxRadius(p, 2))],
      lines: null,
      solid: null,
      dots: [
        path(
          [
            [9.3, 16.2, 0.5],
            [14.7, 16.2, 0.5],
            [14.7, 24, 0],
            [9.3, 24, 0],
          ],
          maxRadius(p, 2),
        ),
      ],
    },
  };
}

export const options = {
  maxWeight: 2.3,
  tintOutline: (shape) => [shape.lines[0]],
  underSign: (shape) => ({
    solid: null,
    lines: shape.lines.slice(0, 1),
    selected: { ...shape.selected, dots: null },
  }),
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'store', 'shop', 'storefront', 'retail store', 'branch', 'dealer', 'outlet', 'boutique',
    'pick up in store', 'click and collect', 'our stores', 'shop building', 'visit us',
    'see it in person', 'near me shop', 'shopfront with awning', 'corner shop', 'grocery store',
    'brick and mortar', 'pop in', 'collect it myself', 'local retailer', 'place to buy',
    'find a dealer',
  ],
  tr: [
    'mağaza', 'dükkan', 'dükkân', 'şube', 'bayi', 'yetkili satıcı', 'satış noktası', 'mağazadan al',
    'mağazadan teslim', 'mağazalarımız', 'dükkan vitrini', 'showroom', 'tenteli bina', 'market',
    'butik', 'satıcının dükkanı', 'yerinde görmek istiyorum', 'gidip bakayım', 'elden alacağım',
    'size gelelim', 'bana yakın dükkan', 'mağazaya uğra', 'esnaf', 'bakkal', 'sokak dükkanı',
    'showroom ziyareti', 'bayi bul', 'satış mağazası', 'tentesi olan yer',
    'çizgili güneşlikli bina', 'stokta olan şube', 'gelip teslim alırım', 'alışveriş yeri',
  ],
};
