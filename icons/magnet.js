import { path, rect, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Magnet', tr: 'Mıknatıs' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['magnetic', 'horseshoe magnet', 'snap to grid', 'attract'],
    tr: ['manyetik', 'çekim gücü', 'at nalı mıknatıs', 'hizaya yapıştır'],
  },
};

export function draw(p) {
  // Upright: a horseshoe that opens at the top, with filled poles.
  const legs = (top) =>
    rotatePath(
      `M4 ${top}L10 ${top}L10 15.4A2 2 0 0 0 14 15.4L14 ${top}L20 ${top}L20 15.4A8 8 0 0 1 4 15.4z`,
      45,
    );
  return {
    body: [legs(round(9.8 - p.weight))],
    solid: [4, 14].map((x) => rotatePath(path(rect(x, 5.6, 6, 4.2, 0), p), 45)),
    selected: { body: [legs(11.4)] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'attraction', 'snap', 'snapping', 'u shaped magnet', 'magnetism', 'pull towards', 'lead magnet',
    'poles', 'north and south pole', 'magnetic field', 'fridge magnet', 'sticks to metal',
    'attract customers', 'physics lesson', 'snap to guides', 'iron filings', 'magnetic clasp',
    'souvenir magnet', 'picks up screws', 'opposites attract', 'neodymium',
    'refrigerator decoration', 'dropped screw finder', 'lead generation', 'auto align',
    'red u with white tips', 'electromagnet', 'repel', 'magnetic mount',
  ],
  tr: [
    'kendine çeken', 'metal çeker', 'mıknatıslı', 'kırmızı u şekli', 'müşteri çekmek',
    'çekim alanı', 'fizik deneyi', 'yapışma', 'kutuplar', 'manyetik alan', 'buzdolabı mıknatısı',
    'mıknatıslı kapak', 'mıknatıs gibi', 'demiri çeken', 'ızgaraya yapış', 'kuzey güney kutbu',
    'mıknatıslı şarj', 'fizik dersi', 'buzdolabı süsü', 'iğneleri toplayan',
    'vida düşürdüm bulamıyorum', 'metal parçaları yakala', 'pusulayı şaşırtan', 'neodyum',
    'zıt kutuplar', 'hatıra magneti', 'magnet kartvizit', 'ferromanyetik', 'müşteri çeken içerik',
    'kendiliğinden hizalansın', 'çilingir sipariş magneti', 'nal gibi demir',
  ],
};
