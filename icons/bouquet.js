import { around, capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Bouquet', tr: 'Çiçek buketi' },
  topic: 'Weather and nature',
  sectors: ['shopping', 'home'],
  words: {
    en: ['bunch of flowers', 'flowers', 'flower delivery', 'florist', 'bridal bouquet'],
    tr: ['buket', 'çiçek demeti', 'çiçekçi', 'gelin buketi', 'çiçek siparişi'],
  },
};

/** Five round petals around an open eye, which runs the other way round and cuts a hole. */
const bloom = (x, y, r, eye) => {
  const half = Math.PI / 5;
  const at = (a) => `${round(x + 0.72 * r * Math.cos(a))} ${round(y + 0.72 * r * Math.sin(a))}`;
  const petal = round(0.5 * r);
  return (
    `M${at(-Math.PI / 2 - half)}${around(5, (a) => `A${petal} ${petal} 0 0 1 ${at(a + half)}`).join('')}z` +
    `M${round(x - eye)} ${y}A${eye} ${eye} 0 0 0 ${round(x + eye)} ${y}A${eye} ${eye} 0 0 0 ${round(x - eye)} ${y}z`
  );
};

/** Upright, with a ribbon and the stems below it; a bare paper cone reads as a megaphone or a pot. */
export function draw(p) {
  const soft = evenRadius(p, 1.2);
  const end = round(22 - capInset(p));
  return {
    body: [
      path(
        [
          [3.6, 12.5, 0.5],
          [12, 10.8, 0.3],
          [20.4, 12.5, 0.5],
          [14, 18.8, 0.3],
          [10, 18.8, 0.3],
        ],
        soft,
      ),
    ],
    lines: [`M11 18.6L8.8 ${end}M13 18.6L15.2 ${end}`],
    solid: [
      bloom(12, 5.2, 4.1, 1.35),
      bloom(4.9, 7.6, 3.5, 1.1),
      bloom(19.1, 7.6, 3.5, 1.1),
      path(
        [
          [8.8, 17, 0.4],
          [15.2, 17, 0.4],
          [15.2, 19.4, 0.4],
          [8.8, 19.4, 0.4],
        ],
        soft,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'send flowers', 'order flowers', 'birthday flowers', 'flower shop', 'flower gift',
    'wedding flowers', 'anniversary flowers', 'mothers day flowers', 'valentines flowers',
    'get well flowers', 'sorry flowers', 'wrapped flowers', 'flowers in paper', 'romantic gift',
    'fresh cut flowers', 'thank you flowers', 'same day flowers', 'flower arrangement',
    'mothers day gift', 'valentine flowers', 'tied with a ribbon', 'bride throws it',
    'a dozen roses', 'flower shop order', 'hand tied flowers', 'stems tied together',
    'graduation flowers', 'hold flowers in hand',
  ],
  tr: [
    'çiçek gönder', 'çiçek yolla', 'çiçek al', 'doğum günü çiçeği', 'sevgiliye çiçek',
    'anneler günü çiçeği', 'yıl dönümü çiçeği', 'geçmiş olsun çiçeği', 'özür çiçeği',
    'tebrik çiçeği', 'düğün çiçeği', 'gelin çiçeği', 'kâğıda sarılı çiçek', 'aynı gün çiçek',
    'çiçek aranjmanı', 'demet', 'romantik hediye', 'taze çiçek', 'kız isteme çiçeği',
    'kağıda sarılı çiçekler', 'kurdeleyle bağlı çiçekler', 'elde taşınan çiçekler',
    'gelinin fırlattığı', 'çiçek göndermek', 'sevgililer günü hediyesi',
    'öğretmenler günü hediyesi', 'bir demet gül', 'kurdeleli çiçek paketi',
    'saplarından bağlı çiçekler', 'mezuniyet çiçeği', 'çiçek hediye etmek',
    'hastaya götürülen çiçek',
  ],
};
