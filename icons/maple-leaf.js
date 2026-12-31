import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Maple leaf', tr: 'Akçaağaç yaprağı' },
  topic: 'Weather and nature',
  sectors: ['home', 'fashion'],
  words: {
    en: ['maple', 'autumn leaf', 'fall leaf', 'canada'],
    tr: ['sonbahar yaprağı', 'çınar yaprağı', 'kuru yaprak', 'kanada'],
  },
};

const RIGHT = [
  [14, 5.8, 0.2],
  [16.2, 4.8],
  [15.2, 9.8, 0.2],
  [18.4, 6.8],
  [19.2, 8.8, 0.2],
  [22, 8.4],
  [20.8, 11.4, 0.2],
  [22, 12.6],
  [17.2, 16.4, 0.2],
  [17.8, 18.4],
];

export function draw(p) {
  const left = RIGHT.map(([x, y, c]) => [round(24 - x), y, c]).reverse();
  return {
    body: [path([[12, 2], ...RIGHT, [12, 17.6, 0], ...left], evenRadius(p, 0.6))],
    lines: [`M12 13V${round(22 - capInset(p))}`],
  };
}
export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'autumn', 'fall', 'fallen leaf', 'falling leaves', 'foliage', 'red leaf', 'orange leaf',
    'canadian', 'maple syrup', 'fall collection', 'autumn sale', 'season change', 'october',
    'november', 'pointed leaf', 'leaf with five points', 'rake leaves', 'tree leaf',
    'canadian flag leaf', 'red pointed leaf', 'autumn season', 'fall colors', 'toronto',
    'fall sale', 'red leaf on flag', 'spiky leaf', 'hockey team leaf', 'ottawa',
  ],
  tr: [
    'sonbahar', 'güz', 'hazan', 'akçaağaç', 'akağaç', 'dökülen yaprak', 'yapraklar dökülüyor',
    'turuncu yaprak', 'kırmızı yaprak', 'sarı yaprak', 'sonbahar koleksiyonu', 'sonbahar indirimi',
    'mevsim geçişi', 'beş köşeli yaprak', 'akçaağaç şurubu', 'ekim', 'kasım', 'çınar',
    'sivri uçlu yaprak', 'kanada bayrağındaki yaprak', 'düşen yapraklar', 'ekim ayı', 'güz mevsimi',
    'beş parmaklı yaprak', 'kanadaya göç', 'şurubu olan ağaç', 'toronto', 'sivri kenarlı yaprak',
    'ağaçtan düşen yaprak', 'kanada simgesi', 'çok uçlu yaprak',
  ],
};
