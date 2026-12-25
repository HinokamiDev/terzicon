import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Cooking pot', tr: 'Tencere' },
  topic: 'Food and drink',
  sectors: ['home', 'food'],
  words: {
    en: ['kitchen', 'cook', 'recipe', 'saucepan', 'cookware'],
    tr: ['mutfak', 'yemek pişir', 'pişirme', 'tarif', 'ocak üstü'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 10, 0.2],
          [20, 10, 0.2],
          [20, 21.4],
          [4, 21.4],
        ],
        evenRadius(p, 3),
      ),
    ],
    lines: [
      `M${round(3 + capInset(p))} 7H${round(21 - capInset(p))}`,
      'M12 6.4V3.6',
      `M${round(2)} 13.4H4.4M19.6 13.4H22`,
    ].map((x, i) =>
      i === 2 ? `M${round(1.6 + capInset(p))} 13.6H4.4M19.6 13.6H${round(22.4 - capInset(p))}` : x,
    ),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'what to cook tonight', 'soup', 'lid and two handles', 'kitchenware', 'pots and pans',
    'pressure cooker', 'non stick', 'stainless steel set', 'boil water', 'how to cook', 'recipes',
    'stove top', 'pot of food', 'stew', 'casserole', 'cooking pot', 'hot pot', 'home cooking',
    'dinner', 'simmering', 'pot', 'one pot meal', 'comfort food', 'casserole dish',
  ],
  tr: [
    'akşama ne pişirsem', 'çorba', 'çeyiz', 'kapaklı iki kulplu kap', 'ocakta kaynayan',
    'mutfak eşyası', 'mutfak gereçleri', 'düdüklü', 'çelik tencere seti', 'yapışmaz tencere',
    'bakır kap', 'kısık ateşte', 'nasıl pişirilir', 'kap kacak', 'yemek tarifleri',
    'tencere yemeği', 'tencere', 'güveç', 'yahni', 'sulu yemek', 'ev yemeği', 'yemek pişiriyor',
    'ocaktaki yemek', 'türlü', 'kazan', 'esnaf lokantası', 'akşam yemeği', 'dumanı tüten tencere',
    'haşlama', 'pişmiş yemek',
  ],
};
