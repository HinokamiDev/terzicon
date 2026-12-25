import { circle, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Glasses', tr: 'Gözlük' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'health'],
  words: {
    en: ['eyeglasses', 'optician', 'spectacles', 'reading glasses'],
    tr: ['optik', 'numaralı gözlük', 'okuma gözlüğü', 'güneş gözlüğü'],
  },
  aliases: { sfSymbols: ['eyeglasses'] },
};

export function draw(p) {
  return {
    body: [circle(6.6, 14.4, 4.6), circle(17.4, 14.4, 4.6)],
    lines: [
      'M10.8 13.4A1.7 1.7 0 0 1 13.2 13.4',
      line(
        [
          [2 + p.weight / 2, 13],
          [4.6, 5.6],
          [7.4, 5.6],
        ],
        evenRadius(p, 1.2),
      ),
      line(
        [
          [22 - p.weight / 2, 13],
          [19.4, 5.6],
          [16.6, 5.6],
        ],
        evenRadius(p, 1.2),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cant see far', 'cant read small text', 'eye test', 'short sighted', 'worn on the nose',
    'two lenses and arms', 'blue light filter', 'sunglasses', 'shades', 'choose a frame',
    'contact lenses', 'eye care', 'glasses', 'eyeglasses', 'spectacles', 'eyewear',
    'reading glasses', 'specs', 'optician', 'frames', 'lenses', 'vision', 'optical',
    'prescription glasses', 'nerd',
  ],
  tr: [
    'uzağı göremiyorum', 'yakını göremiyorum', 'yazıları okuyamıyorum', 'gözüm bozuldu',
    'göz muayenesi', 'miyop', 'astigmat', 'burna takılan', 'iki camlı saplı', 'mavi ışık filtresi',
    'gözlükçü', 'lens', 'çerçeve seç', 'yakın gözlüğü', 'güneşten gözüm kamaşıyor', 'gözlük',
    'numaralı gözlük', 'gözlük çerçevesi', 'optik', 'okuma gözlüğü', 'çerçeve', 'cam',
    'göz bozukluğu', 'optikçi', 'görme', 'gözlük camı', 'okuma modu', 'göz doktoru reçetesi',
    'iki yuvarlak cam', 'gözlüklü',
  ],
};
