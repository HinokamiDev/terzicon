import { round } from '#draw';

export const about = {
  name: { en: 'Camel', tr: 'Deve' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books'],
  words: { en: ['dromedary', 'caravan', 'desert animal'], tr: ['hecin', 'kervan', 'çöl gemisi'] },
};

/** One high hump, long legs and a neck that dips before it rises. */
export function draw(p) {
  const belly = round(18 - p.weight * (p.contrast || 1));
  return {
    body: [
      'M7.6 12.6C10.4 12.4 10.4 4 14.4 4C18.2 4 17.8 9.4 19.8 10.2C21.4 10.8 22 12.2 22 14V18H7.6z',
    ],
    solid: [
      'M6.4 3.4L7.2 1.8L8.2 3.6C8.9 4.4 9 5.4 8.7 6.6C8.4 8 8 9 8.2 10.2C8.3 11.2 8.8 11.4 9.6 11.2L8.8 18C5.4 17.4 4.2 14 4.6 10.6C4.7 9.6 4.8 8.8 4.6 8C3.8 7.9 3 8.1 2.4 7.8C1.4 7.4 1.4 5.8 2.4 5.2C3.8 4.6 4.8 3.6 6.4 3.4z',
      `M7 ${belly}H11.2V22H8L7.5 17.8z`,
      `M18.4 ${belly}H22V22H18.8z`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'camel', 'dromedary', 'hump', 'desert animal', 'caravan animal', 'desert ride', 'sahara',
    'camel tour', 'camel milk', 'pack animal', 'one humped camel', 'desert', 'ship of the desert',
    'camel ride', 'camel wool', 'animal with a hump', 'crosses the desert', 'carries water',
    'bump on its back', 'walks on sand', 'spitting animal', 'egypt tour animal', 'bactrian',
    'silk road', 'arabian animal', 'hump day', 'rides through sand', 'long lashes desert beast',
  ],
  tr: [
    'deve', 'hörgüçlü', 'tek hörgüçlü deve', 'hecin devesi', 'çöl hayvanı', 'çöl gemisi', 'kervan',
    'çöl turu', 'sahra', 'deve güreşi', 'deve sütü', 'çöl yolculuğu', 'hörgüç', 'binek hayvanı',
    'sıcak iklim hayvanı', 'deveye binmek', 'kapadokya deve turu', 'deve kervanı', 'deve yünü',
    'deve tüyü', 'susuz yürüyen', 'sırtında tümsek olan', 'kumda yürüyen hayvan',
    'uzun bacaklı çöl hayvanı', 'tüküren hayvan', 'mısır piramit gezisi', 'arap yarımadası hayvanı',
    'deve çobanı', 'develer', 'ipek yolu yolculuğu', 'dubai çöl gezisi', 'sırtında yük taşıyan',
    'dudağı sarkık hayvan', 'çift hörgüçlü', 'deve gibi',
  ],
};
