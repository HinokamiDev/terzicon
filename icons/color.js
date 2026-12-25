import { circle, line, maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Color', tr: 'Renk' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['colour', 'palette', 'paint', 'colour options', 'swatch'],
    tr: ['renk seçeneği', 'boya paleti', 'palet', 'renkler', 'tema rengi'],
  },
  aliases: { sfSymbols: ['paintpalette', 'swatchpalette'] },
};

export function draw(p) {
  return {
    body: [
      'M12 2.2A9.8 9.8 0 1 0 12 21.8C13.7 21.8 14.4 20.5 13.7 19.2C12.8 17.5 13.8 15.9 15.7 15.9H18.2C20.4 15.9 21.8 14.4 21.8 12.1C21.8 6.6 17.4 2.2 12 2.2z',
    ],
    dots: p.simple
      ? [circle(7, 11.8, 1.6), circle(11.2, 7.2, 1.6), circle(16.4, 9.4, 1.6)]
      : [
          circle(6.8, 12.6, 1.35),
          circle(8.9, 7.8, 1.35),
          circle(14, 6.8, 1.35),
          circle(17.6, 10.8, 1.35),
        ],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  palette: {
    name: { en: 'Color, palette', tr: 'Renk, palet' },
    words: { en: ['paint palette'], tr: ['boya paleti', 'renk paleti'] },
    draw,
  },
  swatches: {
    name: { en: 'Color, swatches', tr: 'Renk, kart' },
    words: {
      en: ['color swatches', 'color cards', 'colour swatches'],
      tr: ['renk kartelası', 'kumaş örneği', 'renk kartları'],
    },
    draw: (p) => ({
      body: [path(rect(2.4, 2, 8.2, 20), maxRadius(p, 2))],
      lines: [
        line(
          [
            [10.8, 6.6],
            [14.9, 2.6 + (p.roundCaps ? p.weight * 0.2 : 0)],
            [20.6, 8.3],
            [10.8, 18],
          ],
          maxRadius(p, 1.2),
        ),
        line(
          [
            [17, 12.2],
            [21.9 - p.weight / 2, 12.2],
            [21.9 - p.weight / 2, 21.9 - p.weight / 2],
            [9, 21.9 - p.weight / 2],
          ],
          maxRadius(p, 1.6),
        ),
      ],
      dots: [circle(6.5, 17.2, 1.35)],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'other colors available', 'does it come in black', 'choose a color', 'change the color',
    'what colors do you have', 'hue', 'shade', 'tint', 'artist board with paint', 'color chart',
    'recolor', 'available in more colors', 'palette', 'color palette', 'colors', 'colour', 'theme',
    'paint palette', 'art', 'artist', 'color picker', 'appearance', 'design', 'customize look',
  ],
  tr: [
    'başka rengi var mı', 'rengini beğenmedim', 'bunun siyahı var mı', 'rengi değiştir',
    'hangi renkleri var', 'rengini seçin', 'boya tahtası', 'ton seçimi', 'delikli boya tabağı',
    'renk kartelası', 'renk skalası', 'evi boyatacağım', 'sulu boya', 'renkli olsun',
    'fırça ve boyalar', 'renk paleti', 'palet', 'boya paleti', 'ressam paleti', 'renkler',
    'renk seç', 'tema rengi', 'renk seçenekleri', 'sanat', 'resim yapmak', 'görünümü değiştir',
    'tasarım', 'boya renkleri', 'kişiselleştir',
  ],
};
