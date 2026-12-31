import { evenRadius, mirrorPath, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Ribbon', tr: 'Kurdele' },
  topic: 'Clothing and care',
  sectors: ['shopping', 'fashion', 'baby'],
  words: { en: ['bow', 'ribbon bow', 'hair bow'], tr: ['fiyonk', 'kurdele fiyonk', 'saç fiyonku'] },
};

export function draw(p) {
  const loop =
    'M12 9.2C9.6 5 6.8 2.4 4.6 2.4C2.8 2.4 2 4.2 2 7.6C2 10.6 2.8 12.2 4.6 12.2C7 12.2 9.8 11.2 12 9.2z';
  // Both tails are one shape that starts under the knot.
  const tails = path(
    [
      [10, 11.6],
      [14, 11.6],
      [20.2, 20.2],
      [16.8, 19.4],
      [14.8, 22],
      [12, 14.6],
      [9.2, 22],
      [7.2, 19.4],
      [3.8, 20.2],
    ],
    noRadius(p),
  );
  const knot = (grow) =>
    path(rect(9.6 - grow, 6.4 - grow, 4.8 + 2 * grow, 6 + 2 * grow), evenRadius(p, 1.8));
  return {
    body: [loop, mirrorPath(loop)],
    solid: [knot(0), tails],
    selected: { gap: [knot(1.3)] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ribbon', 'pink bow', 'gift wrap', 'decoration', 'wrapping', 'gift bow', 'girls accessories',
    'coquette', 'tie a bow', 'opening ceremony ribbon', 'coquette style', 'satin ribbon',
    'dress detail', 'present decoration', 'cut the ribbon', 'ballet', 'girly', 'bow on a gift',
    'gift wrapping', 'tied in a bow', 'grand opening', 'hair accessory', 'two loops and tails',
    'satin', 'bow for present', 'loops with two tails',
  ],
  tr: [
    'kurdele', 'pembe kurdele', 'pembe fiyonk', 'süs kurdelesi', 'hediye paketi süsü',
    'saç kurdelesi', 'şerit', 'kurdele bağlamak', 'süslemek', 'paketleme', 'açılış kurdelesi',
    'kız çocuk tokası', 'kutlama süsü', 'saten kurdele', 'kız bebek süsü', 'elbise fiyongu',
    'balerin', 'kurdele kesmek', 'nişan kurdelesi', 'hediyenin üstündeki', 'saça takılan',
    'paket bağlamak', 'açılışta kesilen', 'iki kulaklı düğüm', 'bağlanmış şerit',
    'hediye paketi yap', 'süsleme', 'doğum günü paketi', 'saten şerit', 'tatlı kız tarzı',
  ],
};
