import { capInset, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Meteor', tr: 'Göktaşı' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['meteorite', 'comet', 'asteroid', 'shooting star'],
    tr: ['meteor', 'kuyruklu yıldız', 'asteroit', 'kayan yıldız'],
  },
};

/** A rock with craters that leaves a trail; the uneven outline keeps it from being a ball. */
export function draw(p) {
  const c = capInset(p);
  return {
    body: [
      path(
        [
          [5.4, 9],
          [10.6, 8],
          [15, 11],
          [16, 16],
          [13, 20.8],
          [7.6, 22],
          [3, 18.8],
          [2, 13.4],
        ],
        evenRadius(p, 2),
      ),
    ],
    dots: [circle(7.2, 13.6, 1.5), circle(10.8, 17.2, 1.2)],
    lines: [
      `M12 6.4L${round(16.4 - c * 0.7)} ${round(2 + c * 0.7)}`,
      `M15.6 8.4L${round(22 - c * 0.7)} ${round(2 + c * 0.7)}`,
      `M17.8 11.8L${round(22 - c * 0.7)} ${round(7.6 + c * 0.7)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'meteor', 'meteorite', 'shooting star', 'comet', 'asteroid', 'falling star', 'meteor shower',
    'fireball', 'space rock', 'astronomy', 'cosmos', 'impact', 'make a wish',
    'end of the dinosaurs', 'crater', 'falling from space', 'flaming rock', 'rock with fire tail',
    'wish upon a star', 'perseids', 'armageddon', 'burning in atmosphere', 'streak across the sky',
    'killed the dinosaurs', 'crash into earth', 'night sky event',
  ],
  tr: [
    'göktaşı', 'meteor', 'kayan yıldız', 'kuyruklu yıldız', 'asteroit', 'gökten düşen taş',
    'meteor yağmuru', 'ateş topu', 'uzay taşı', 'gök cismi', 'astronomi', 'alevli kaya',
    'dilek tut', 'yıldız kaydı', 'dinozorların sonu', 'dünyaya çarpan taş', 'krater',
    'kuyruğu alevli taş', 'gökten gelen ateşli kaya', 'uzaydan düşen', 'dileğimi tuttum', 'perseid',
    'dinozorları yok eden', 'arkasında iz bırakan', 'gezegene çarpan', 'kıyamet filmi', 'yanan taş',
    'gece gökyüzünde kayan', 'gökyüzü olayı', 'hızla düşen', 'armageddon',
  ],
};
