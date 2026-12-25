import { evenRadius, line, noRadius, path, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Cargo space', tr: 'Hacim' },
  topic: 'Vans and cargo',
  sectors: ['automotive', 'logistics'],
  words: { en: ['load volume', 'dimensions'], tr: ['yükleme hacmi', 'boyutlar', 'en boy'] },
};

export function draw(p) {
  const x = 15;
  const scale = 0.76;
  const at = (dx, dy) => [round(x + dx * scale), round(2 + dy * scale)];
  const to = (dx, dy) => at(dx, dy).join(' ');
  const corners = [at(0, 0), at(9, 4.8), at(9, 15.6), at(0, 20.4), at(-9, 15.6), at(-9, 4.8)];
  const sharp = noRadius(p);
  const tip = tipInset(p);
  // One arrow along each side: how high and how wide.
  const arrows = (from, end, place) => [
    `M${place(from + tip + 0.4).join(' ')}L${place(end - tip - 0.4).join(' ')}`,
    line([place(from + tip + 2, -2), place(from + tip), place(from + tip + 2, 2)], sharp),
    line([place(end - tip - 2, -2), place(end - tip), place(end - tip - 2, 2)], sharp),
  ];
  return {
    body: [
      path(
        corners.map((point) => [...point, 0.6]),
        evenRadius(p, 2),
      ),
    ],
    details: [`M${to(-8.6, 5.2)}L${to(0, 9.8)}L${to(8.6, 5.2)}M${to(0, 9.8)}V17`],
    cutouts: [`M${to(-10, 4.4)}L${to(0, 9.8)}L${to(10, 4.4)}M${to(0, 9.8)}V20`],
    lines: [
      ...arrows(2, 17, (along, across = 0) => [round(4 + across), round(along)]),
      ...arrows(8, 22, (along, across = 0) => [round(along), round(20 + across * 0.9)]),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cargo space', 'load volume', 'boot space', 'trunk space', 'cargo volume', 'capacity',
    'cubic metres', 'load area', 'dimensions', 'interior space', 'how much fits', 'cube',
    'will a fridge fit', 'room for luggage', 'how big inside', 'seats folded down',
    'space in the back', 'how many boxes fit', 'moving house', '3d box', 'length width depth',
    'roomy', 'luggage room', 'litres of boot',
  ],
  tr: [
    'yük hacmi', 'yükleme hacmi', 'bagaj hacmi', 'bagaj', 'yük alanı', 'ne kadar yük sığar',
    'iç hacim', 'boyutlar', 'en boy derinlik', 'kargo alanı', 'metreküp', 'küp',
    'eşyalarım sığar mı', 'taşıma alanı', 'buzdolabı girer mi', 'koltuk sığar mı',
    'taşınırken yeter mi', 'arkaya ne sığar', 'kaç koli alır', 'kasa ölçüsü', 'içi ne kadar geniş',
    'üç boyutlu kutu', 'kaç metreküp', 'koltuklar yatınca', 'ferah iç mekan', 'bavullar sığar mı',
    'oylum', 'arkanın genişliği', 'kübik şekil', 'litre bagaj',
  ],
};
