import { capInset, mirrorPath, round } from '#draw';

export const about = {
  name: { en: 'Butterfly', tr: 'Kelebek' },
  topic: 'Weather and nature',
  sectors: ['cosmetics', 'baby'],
  words: {
    en: ['wings', 'spring', 'transformation'],
    tr: ['kanat', 'bahar', 'hafiflik', 'değişim', 'tırtıl'],
  },
};

export function draw(p) {
  const right =
    'M12 9.6C13.4 5.4 16.4 3 19.8 3C21.4 3 22 4 22 5.6C22 9.4 20.2 12.2 17 13C19.2 13.6 20.4 15 20.4 17C20.4 19.4 18.8 21.2 16.6 21.2C14.2 21.2 12.6 19.2 12 16.4z';
  return {
    body: [right, mirrorPath(right)],
    lines: [
      `M12 ${round(17.6 - capInset(p))}V8.6`,
      `M12 8.8L${round(9.8 + capInset(p) * 0.4)} ${round(3 + capInset(p))}M12 8.8L${round(14.2 - capInset(p) * 0.4)} ${round(3 + capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cocoon', 'caterpillar turns into', 'lands on flowers', 'colourful insect',
    'butterflies in my stomach', 'delicate', 'new you', 'makeover', 'butterfly tattoo',
    'butterfly stroke', 'spring collection', 'light as air', 'butterfly', 'moth', 'wings', 'insect',
    'nature', 'spring', 'transformation', 'metamorphosis', 'garden', 'pretty', 'flutter',
    'butterfly pattern',
  ],
  tr: [
    'rengârenk uçan', 'çiçeğe konan', 'narin böcek', 'kozadan çıkan', 'bir günlük ömrü olan',
    'karnımda kelebekler uçuşuyor', 'yeniden doğuş', 'hafiflemek', 'bahar koleksiyonu',
    'kız çocuk odası', 'saç tokası', 'kelebek dövmesi', 'kelebek stil yüzme', 'doğa parkı',
    'estetik', 'kelebek', 'kanatlı böcek', 'renkli kanatlar', 'doğa', 'bahar', 'uçan böcek',
    'pervane böceği', 'dönüşüm', 'değişim', 'şirin', 'narin', 'bahçe', 'tırtıldan çıkan',
    'çocuk teması', 'kelebek deseni',
  ],
};
