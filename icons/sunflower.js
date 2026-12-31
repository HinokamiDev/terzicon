import { around, capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Sunflower', tr: 'Ayçiçeği' },
  topic: 'Weather and nature',
  sectors: ['home', 'food'],
  words: {
    en: ['sunflowers', 'sunflower seeds', 'sunflower oil', 'helianthus'],
    tr: ['günebakan', 'ayçekirdeği', 'ayçiçek yağı', 'gündöndü'],
  },
};

/** Big dark disc and pointed petals; the stem takes the place of the lowest petal. */
export function draw(p) {
  const [x, y] = [12, 9.9];
  const petal = (a) => {
    const at = (r, side) =>
      `${round(x + r * Math.cos(a) - side * Math.sin(a))} ${round(y + r * Math.sin(a) + side * Math.cos(a))}`;
    return `M${at(4.7, -1.1)}C${at(5.4, -2.1)} ${at(6.9, -1.6)} ${at(8.2, 0)}C${at(6.9, 1.6)} ${at(5.4, 2.1)} ${at(4.7, 1.1)}C${at(4.9, 0.4)} ${at(4.9, -0.4)} ${at(4.7, -1.1)}z`;
  };
  return {
    solid: [
      circle(x, y, 3.3),
      ...around(8, petal).filter((_, i) => i !== 4),
      'M12.4 22.1C13.4 20 16.2 18.8 20.4 19C19.6 21.6 16.4 22.6 12.4 22.1z',
      'M11.6 22.1C10.6 20 7.8 18.8 3.6 19C4.4 21.6 7.6 22.6 11.6 22.1z',
    ],
    lines: [`M12 ${round(14.6 + capInset(p))}V${round(22 - capInset(p))}`],
  };
}
export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'yellow flower', 'big yellow flower', 'summer flower', 'sunflower field', 'flower with seeds',
    'turns to the sun', 'flower facing the sun', 'cooking oil', 'vegetable oil', 'seed snack',
    'roasted seeds', 'bird food', 'garden flower', 'cheerful flower', 'late summer', 'farm crop',
    'van gogh', 'brown center yellow petals', 'seeds inside flower', 'ukraine symbol',
    'tall yellow plant', 'field of yellow', 'flower with dark center', 'tall flower yellow petals',
    'flower that follows sun',
  ],
  tr: [
    'sarı çiçek', 'iri sarı çiçek', 'büyük sarı çiçek', 'güneşe dönen çiçek', 'tarla çiçeği',
    'yaz çiçeği', 'ayçiçek tarlası', 'çekirdek', 'çekirdek çitlemek', 'sıvı yağ', 'yağlık bitki',
    'trakya', 'bahçe çiçeği', 'neşeli çiçek', 'çekirdekli çiçek', 'kuş yemi', 'sarı büyük çiçek',
    'ortası kahverengi sarı', 'çitlenen çekirdek', 'trakya tarlası', 'van gogh', 'sarı yapraklı',
    'tarladaki sarı çiçekler', 'uzun saplı sarı çiçek', 'çekirdek veren çiçek', 'çit çit',
    'sarı taç yapraklı', 'başı güneşe bakan', 'ortası çekirdekli çiçek',
  ],
};
