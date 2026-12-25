import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Feather', tr: 'Kuş tüyü' },
  topic: 'Weather and nature',
  sectors: ['home', 'books'],
  words: {
    en: ['quill', 'plume', 'lightweight', 'bird feather'],
    tr: ['tüy', 'kalem tüy', 'kaz tüyü', 'hafif'],
  },
};

// The lower edge is split twice, the way a vane comes apart; a smooth one would be a leaf.
export function draw(p) {
  const end = round(2.2 + capInset(p) * 0.8);
  const quill = `M${end} ${24 - end}L`;
  return {
    body: [
      'M21.8 2.2C22 4.8 21.5 7 20.4 9.2H16.4L18.4 11.6C17.6 12.9 16.6 14 15.4 15H11.6L13.2 16.8C10.8 18 8.4 18.5 5.6 18.4C3.8 10.2 9.8 2.6 21.8 2.2z',
    ],
    lines: [quill + '6.6 17.4'],
    selected: { details: ['M4 20L14 10'], lines: [quill + '6 18'] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'feather', 'quill', 'plume', 'lightweight', 'light as a feather', 'bird feather',
    'down filling', 'soft', 'featherweight', 'lite version', 'poetry', 'old fashioned pen',
    'weighs nothing', 'goose down', 'down jacket', 'write a poem', 'tickle', 'writers pen',
    'ink and quill', 'literature', 'molting', 'pillow stuffing', 'duvet filling',
    'floats down slowly', 'off a birds wing', 'plumage', 'downy', 'boa', 'calligraphy',
  ],
  tr: [
    'tüy', 'kuş tüyü', 'hafif', 'kalem tüy', 'tüy gibi', 'kaz tüyü', 'az yer kaplar', 'hafif sürüm',
    'yumuşak', 'şiir yazmak', 'tüy kalem', 'kuş tüyü yastık', 'kaz tüyü mont', 'hiç ağırlığı yok',
    'gıdıklamak', 'eski usul kalem', 'kuştan düşen', 'ince ve hafif', 'telek',
    'uçup gidecek kadar hafif', 'kuşun kanadından', 'hokka kalemi', 'divit', 'edebiyat',
    'mürekkebe batırılan kalem', 'kaz tüyü yorgan', 'dolgulu mont', 'sadeleştirilmiş uygulama',
    'yastığın içindeki', 'tüy dökmek', 'tüy sıklet',
  ],
};
