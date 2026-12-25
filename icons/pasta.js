import { ellipse, movePath, rotatePath } from '#draw';

export const about = {
  name: { en: 'Pasta', tr: 'Makarna' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['penne', 'macaroni', 'rigatoni'], tr: ['penne', 'spagetti', 'düdük makarna'] },
};

export function draw(p) {
  const tilt = (d) => movePath(rotatePath(d, -44), 1.25, 1.45, 0.88);
  return {
    // Penne: a ridged tube with slanted ends and its opening in view.
    body: [tilt('M2 6.2L18.4 6.2C21.6 6.2 26 17.8 22.6 17.8L6.2 17.8C2.4 17.8 -1.8 6.2 2 6.2z')],
    dots: [tilt(ellipse(1.5, 3.3, -20, 5.3, 11.6))],
    details: p.simple
      ? [tilt('M10.4 12L18.6 12')]
      : [tilt('M9.4 10.3L17.6 10.3M10.8 13.7L19 13.7')],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'spaghetti', 'italian food', 'bolognese', 'pasta dish', 'plate of pasta', 'italian restaurant',
    'carbs', 'linguine', 'dinner pasta', 'penne', 'macaroni', 'mac and cheese', 'al dente',
    'dry pasta', 'boil some pasta', 'tomato sauce', 'rigatoni', 'quick dinner idea',
    'little tubes on a fork', 'cheap student dinner', 'noodles from italy', 'fusilli', 'lasagna',
    'alfredo', 'pesto', 'arrabbiata', 'carbonara', 'kids menu dish', 'drain in a colander',
  ],
  tr: [
    'spagetti', 'soslu makarna', 'italyan makarnası', 'domates soslu', 'restoran yemeği makarna',
    'bolonez', 'akşam yemeği makarna', 'makarna çeşitleri', 'karbonhidrat', 'makarna', 'penne',
    'kalem makarna', 'kuru makarna', 'makarna haşlamak', 'fırın makarna', 'italyan mutfağı',
    'öğrenci evi yemeği', 'pratik akşam yemeği', 'suda haşlanan hamur', 'kalem gibi kesilmiş boru',
    'çatala batan borucuk', 'makarnacı', 'burgu', 'fiyonk', 'kremalı mantarlı', 'pesto soslu',
    'arabiata', 'lazanya', 'çocuk menüsü', 'öğrenci yemeği', 'süzgeçte süzmek',
  ],
};
