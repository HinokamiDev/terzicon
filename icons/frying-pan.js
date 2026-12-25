import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Frying pan', tr: 'Tava' },
  topic: 'Furniture and tableware',
  sectors: ['home', 'food'],
  words: {
    en: ['pan', 'saucepan', 'cook', 'skillet'],
    tr: ['sote', 'ocakta pişir', 'kızartma tavası', 'döküm tava'],
  },
  aliases: { sfSymbols: ['frying.pan'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 11.4, 0.4],
          [16, 11.4, 0.4],
          [14.4, 18, 1.4],
          [3.6, 18, 1.4],
        ],
        evenRadius(p, 2),
      ),
    ],
    lines: [
      `M15.4 12.4L${round(21.5 - capInset(p) * 0.7)} ${round(9.8 + capInset(p) * 0.3)}`,
      ...[6.6, 11.4].map(
        (x) =>
          `M${x} 8.6C${round(x - 1.6)} 7.2 ${round(x + 1.4)} 6 ${x} ${round(3.6 + capInset(p) * 0.5)}`,
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'skillet pan', 'fry eggs', 'omelette pan', 'non stick', 'griddle', 'round pan with handle',
    'cookware', 'kitchenware', 'sauté', 'cast iron', 'crepe pan', 'on the stove', 'fry up',
    'cooking step', 'kitchen utensils', 'shallow cooking pot', 'searing', 'long handle pan',
    'pan fried',
  ],
  tr: [
    'tava çeşitleri', 'saplı yassı kap', 'yumurta kırmak', 'omlet tavası', 'yapışmaz tava', 'wok',
    'teflon', 'krep tavası', 'sapından tutulan', 'sahan', 'granit tava', 'yağda kızart',
    'mutfak gereçleri', 'yemek pişirme kabı', 'menemen yapmak', 'sotelemek', 'kızartmak',
    'ocak üstü', 'mutfak malzemesi al', 'döküm tencere tava', 'pişirme ekipmanı',
    'tarif pişirme adımı', 'yemek yapıyorum', 'uzun saplı', 'yapışmasın diye', 'ızgara tava',
  ],
};
