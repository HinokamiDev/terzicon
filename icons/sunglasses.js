import { evenRadius, line, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Sunglasses', tr: 'Güneş gözlüğü' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'travel'],
  words: {
    en: ['shades', 'sunnies', 'uv protection', 'eyewear'],
    tr: ['koyu camlı gözlük', 'uv koruması', 'yaz aksesuarı'],
  },
};

/** The frame of the glasses with large dark lenses; both catch the light from the same side. */
export function draw(p) {
  const lens =
    'M13 9.6C15.6 9 18.6 9 21 9.4C21.8 9.6 22.2 10.2 22.1 11.2C21.8 16 20.4 18.8 17.4 18.8C14.2 18.8 13 15.4 13 9.6z';
  // Runs against the outline of the lens, which cuts it out.
  const glare = (x) =>
    p.simple ? '' : `M${x + 1.8} 11.4L${x - 0.6} 15.4L${x + 0.8} 16.2L${x + 3.2} 12.2z`;
  const temple = line(
    [
      [21.2 - p.weight / 2, 11],
      [19.6, 5],
      [16.8, 5],
    ],
    evenRadius(p, 1.2),
  );
  const other =
    'M11 9.6C11 15.4 9.8 18.8 6.6 18.8C3.6 18.8 2.2 16 1.9 11.2C1.8 10.2 2.2 9.6 3 9.4C5.4 9 8.4 9 11 9.6z';
  return {
    solid: [lens + glare(16), other + glare(5.2)],
    lines: ['M10 11H14', temple, mirrorPath(temple)],
    selected: { body: [lens, other], solid: null },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sunglasses', 'shades', 'sunnies', 'dark glasses', 'eyewear', 'summer accessory',
    'uv protection', 'sun protection', 'cool', 'beach essentials', 'polarized lenses',
    'tinted glasses', 'sun in my eyes', 'aviators', 'incognito', 'look cool', 'designer shades',
    'ray bans', 'squinting in the sun', 'black glasses', 'driving into the sun',
    'movie star glasses', 'hide my eyes', 'mirrored lenses', 'prescription shades',
    'thug life glasses', 'beach eyewear', 'block the glare', 'optician summer sale',
  ],
  tr: [
    'güneş gözlüğü', 'siyah gözlük', 'koyu camlı gözlük', 'havalı gözlük', 'yaz aksesuarı',
    'güneşten korunma', 'uv koruması', 'plaj', 'güneşli gün', 'havalı', 'polarize cam',
    'güneş gözümü alıyor', 'damla gözlük', 'tatil hazırlığı', 'kendini gizle', 'renkli cam',
    'gözüme güneş giriyor', 'güneşte gözümü kısıyorum', 'siyah camlı gözlük', 'artist gözlüğü',
    'karizma', 'ray ban', 'araba kullanırken güneş', 'plajda takılan gözlük',
    'numaralı güneş gözlüğü', 'ünlüler gibi gözlük', 'aynalı cam', 'tanınmamak için takılan',
    'optik mağazası yaz ürünleri', 'jön gözlüğü', 'degrade camlı gözlük',
  ],
};
