import { capInset, evenRadius, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Rug', tr: 'Halı' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: { en: ['carpet', 'kilim', 'runner', 'mat'], tr: ['yolluk', 'salon halısı', 'dokuma'] },
};

export function draw(p) {
  return {
    body: [path(rect(5, 3.6, 14, 16.8), evenRadius(p, 0.8))],
    details: [
      path(
        [
          [12, 7.6],
          [15.4, 12],
          [12, 16.4],
          [8.6, 12],
        ],
        noRadius(p),
      ),
    ],
    lines: (p.simple ? [6, 12, 18] : [5, 9.7, 14.3, 19]).flatMap((y) => [
      `M${round(2 + capInset(p))} ${y}H5`,
      `M19 ${y}H${round(22 - capInset(p))}`,
    ]),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rugs', 'carpets', 'area rug', 'floor rug', 'hallway runner', 'doormat', 'woven floor covering',
    'shaggy rug', 'round rug', 'fringed rug', 'handwoven rug', 'living room rug',
    'something for the floor', 'cold floor cover', 'floor textile', 'patterned carpet', 'rug size',
    'prayer mat', 'flooring textile',
  ],
  tr: [
    'halı modelleri', 'yer halısı', 'yere serilen', 'yere serilen örtü', 'paspas', 'koridor halısı',
    'çocuk odası halısı', 'yuvarlak halı', 'el dokuması', 'hasır halı', 'peluş halı', 'tüylü halı',
    'makine halısı', 'yer döşemesi örtüsü', 'püsküllü halı', 'saçaklı dikdörtgen',
    'ayağım üşüyor zemin soğuk', 'zemin süsleme', 'desenli yer örtüsü', 'seccade', 'halı ölçüsü',
    'salon için halı', 'halı yıkatma', 'yer tekstili', 'post',
  ],
};
