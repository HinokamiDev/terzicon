import { evenRadius, path, rotatePath } from '#draw';

export const about = {
  name: { en: 'Pen', tr: 'Dolma kalem' },
  topic: 'Time and documents',
  sectors: ['software', 'education'],
  words: {
    en: ['fountain pen', 'ink pen', 'writing pen'],
    tr: ['kalem', 'mürekkepli kalem', 'yazı kalemi'],
  },
};

export function draw(p) {
  const turn = (data) => rotatePath(data, 45);
  return {
    // A whole fountain pen: barrel, grip and the bare nib with its slit.
    body: [
      turn(
        path(
          [
            [8, 1],
            [16, 1],
            [16, 10.6, 0.4],
            [14.8, 15, 0.2],
            [9.2, 15, 0.2],
            [8, 10.6, 0.4],
          ],
          evenRadius(p, 1.8),
        ),
      ),
    ],
    solid: [
      turn(
        'M9.6 16.4L14.4 16.4C14.6 17.8 15.8 18.4 15.8 20C15.8 22.2 13.2 23.6 12 26.2C10.8 23.6 8.2 22.2 8.2 20C8.2 18.4 9.4 17.8 9.6 16.4z' +
          (p.simple
            ? 'M11.2 19.2L11.2 25L12.8 25L12.8 19.2z'
            : 'M11.5 20.6L11.5 25L12.5 25L12.5 20.6A1.1 1.1 0 1 0 11.5 20.6z'),
      ),
    ],
    details: p.simple ? null : [turn('M6 10.4L18 10.4')],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pen', 'ballpoint', 'biro', 'write', 'sign', 'stationery', 'writing tool', 'office supply',
    'sign here', 'handwriting', 'write a letter', 'pen and paper', 'write it down', 'luxury pen',
    'refill the ink', 'author', 'sign the contract', 'write a review', 'put your signature',
    'calligraphy', 'nib', 'writer', 'ink', 'contract signing', 'gold tip', 'pointed ink tip',
    'elegant writing tool',
  ],
  tr: [
    'tükenmez kalem', 'yazı yaz', 'imzala', 'imza at', 'not al', 'kırtasiye', 'okul malzemesi',
    'ofis malzemesi', 'yazı aracı', 'el yazısı', 'doldur ve imzala', 'mektup yaz', 'şık kalem',
    'hediyelik kalem', 'yazar', 'sözleşmeyi imzala', 'mürekkep', 'elle yaz', 'yorum yaz',
    'altın uçlu kalem', 'imza atmak', 'sözleşme imzalama', 'ucu sivri kalem', 'hokka kalemi',
    'mektup yazmak', 'kaligrafi', 'şık hediye kalem', 'elle yazmak', 'yazı yazmak',
    'kartuşlu kalem',
  ],
};
