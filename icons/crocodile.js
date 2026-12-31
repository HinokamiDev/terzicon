import { circle } from '#draw';

export const about = {
  name: { en: 'Crocodile', tr: 'Timsah' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: {
    en: ['alligator', 'croc', 'gator', 'reptile'],
    tr: ['aligator', 'sürüngen', 'kayman'],
  },
};

/** Long open jaws with teeth, eye and nostril on top. */
export function draw(p) {
  // The upper jaw is too thin for light inside a heavy line, so small drawings fill it like the lower one.
  const snout = 'M2.4 11C1.4 8.8 2.4 6.4 4.6 6.4C5.8 6.4 6.4 7.2 7.4 7.4L11.6 8.2L12.6 13.1z';
  const teeth = p.simple
    ? 'M7.8 11L5 14.6L3.2 10zM13 12L10.8 15L8.8 11.2z'
    : 'M3.6 11L5.2 15L7.4 11.8zM8.4 12L10.2 15.4L12 12.8z';
  return {
    body: [
      'M2.4 11C1.4 8.8 2.4 6.4 4.6 6.4C5.8 6.4 6.4 7.2 7.4 7.4L11.6 8.2C12.2 4.6 15.6 3.2 17.8 5.6C20.8 6.4 22.2 8.8 22.2 12V21H7C4 21 2 19.4 2 17.4L14.8 15.6C16.2 15.4 16.2 14 14.8 13.6z',
    ],
    solid: ['M2 17.4L13.6 15.8L11.6 21H7C4 21 2 19.4 2 17.4z', teeth, ...(p.simple ? [snout] : [])],
    dots: [circle(16.4, 9, p.simple ? 1.1 : 1.3)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'crocodile', 'alligator', 'croc', 'gator', 'reptile', 'swamp', 'river predator',
    'dangerous animal', 'scaly', 'caiman', 'crocodile skin', 'crocodile tears', 'big jaws',
    'nile crocodile', 'everglades', 'see you later alligator', 'long snout', 'snapping jaws',
    'alligator bag', 'teeth sticking out', 'looks like a log', 'polo shirt logo animal',
    'giant lizard', 'lurks in the river', 'long toothy mouth', 'bumpy green back',
    'captain hook enemy', 'leather handbag animal',
  ],
  tr: [
    'timsah', 'sürüngen', 'aligator', 'dişli hayvan', 'uzun ağızlı', 'nehir canavarı', 'bataklık',
    'yeşil sürüngen', 'timsah derisi', 'tehlikeli hayvan', 'pullu', 'timsah gözyaşları', 'kayman',
    'nil timsahı', 'timsah yürüyüşü', 'kocaman çeneli', 'nehirde pusuda bekleyen', 'timsah çanta',
    'suyun altından fırlayan', 'dişleri dışarıda hayvan', 'yeşil polo tişört markası',
    'sırtı pütürlü', 'kertenkelenin büyüğü', 'kısa bacaklı uzun kuyruklu', 'nehir kıyısında yatan',
    'ağzı açık bekleyen', 'timsahlar', 'sürünen dişli', 'florida bataklığı', 'kaptan kanca düşmanı',
    'suda kütük gibi duran', 'deri ayakkabı malzemesi',
  ],
};
