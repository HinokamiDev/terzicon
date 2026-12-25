import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Rose', tr: 'Gül' },
  topic: 'Weather and nature',
  sectors: ['cosmetics', 'home'],
  words: {
    en: ['red rose', 'rose flower', 'valentine'],
    tr: ['kırmızı gül', 'gül çiçeği', 'tek dal gül'],
  },
};

/** Two outer petals wrap a bud that is still rolled up. */
export function draw(p) {
  return {
    body: [
      'M12 14.8C7.4 14.8 4 11.6 4 7C4 6 4.2 5.2 4.6 4.6C5.8 4.6 6.8 4.8 7.6 5.2C8 3.4 9.8 2 12 2C14.2 2 16 3.4 16.4 5.2C17.2 4.8 18.2 4.6 19.4 4.6C19.8 5.2 20 6 20 7C20 11.6 16.6 14.8 12 14.8z',
    ],
    details: p.simple
      ? ['M7.4 5C8 8.6 10.4 10.4 16 10.4']
      : ['M7.4 5C7.8 8.2 9.8 9.9 13.2 10.2', 'M16.6 5C16.4 8.8 14.6 11.6 11.6 13.8'],
    lines: [`M12 14V${round(22 - capInset(p))}`],
    solid: ['M12.4 20.6C12.8 17.8 15.2 16.4 19 16.8C18.6 19.8 16 21.2 12.4 20.6z'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rose', 'red rose', 'roses', 'rose flower', 'romantic flower', 'valentine', 'love flower',
    'thorns', 'petals', 'send flowers', 'florist', 'single rose', 'rose bouquet', 'rose water',
    'mothers day', 'anniversary', 'rose scent', 'say it with flowers', 'romance',
    'what to get my wife', 'say sorry with flowers', 'marriage proposal', 'pricks your finger',
    'stem with thorns', 'rosebud', 'long stemmed', 'rose garden', 'february 14', 'flower delivery',
    'beauty and the beast', 'order a bouquet',
  ],
  tr: [
    'gül', 'kırmızı gül', 'gül çiçeği', 'dikenli çiçek', 'aşk çiçeği', 'sevgililer günü',
    'romantik çiçek', 'çiçek gönder', 'güller', 'gül buketi', 'gül yaprağı', 'sevdiğime çiçek',
    'çiçekçi', 'dikenli gül', 'tek dal gül', 'gül suyu', 'gül kokusu', 'anneler günü', 'yıl dönümü',
    'gonca', 'karıma ne alsam', 'özür dilemek için çiçek', 'evlenme teklifi', 'eline batan çiçek',
    'sapında diken olan kırmızı', 'gonca gül', 'gülnihal', 'ısparta', 'gülsuyu', 'gül reçeli',
    'güllük', 'gül bahçesi', 'çiçek siparişi', 'aynı gün çiçek teslimatı', 'sevgiliye hediye',
    '14 şubat',
  ],
};
