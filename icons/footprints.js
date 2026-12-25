import { mirrorPath, movePath } from '#draw';

export const about = {
  name: { en: 'Footprints', tr: 'Ayak izi' },
  topic: 'Health',
  sectors: ['core'],
  words: {
    en: ['steps', 'carbon footprint', 'tracks', 'walking'],
    tr: ['adım', 'karbon ayak izi', 'iz', 'yürüyüş'],
  },
};

const SOLE =
  'M5.8 2C8.3 2 9.8 4.5 9.8 7.5C9.8 9.8 9 11.2 8.9 13.2L3.9 13.6C3.7 11.2 2 10 2 7.1C2 4.1 3.5 2 5.8 2z';
const HEEL = 'M4 15.3L8.9 14.9L9 16.2C9.1 17.8 8 18.9 6.7 19C5.3 19.1 4.2 18.2 4.1 16.8z';

export function draw() {
  const right = (data) => movePath(mirrorPath(data), 0, 3);
  return { body: [SOLE, right(SOLE)], solid: [HEEL, right(HEEL)] };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'footprints', 'footprint', 'footsteps', 'steps', 'walking', 'tracks', 'trail', 'barefoot',
    'step counter', 'follow the trail', 'carbon footprint', 'feet prints', 'someone was here',
    'steps in the snow', 'wet feet on the floor', 'detective', 'follow in footsteps',
    'where i have been', 'our journey', 'digital footprint', 'baby feet', 'walk this way',
    'prints on the beach', 'tracking an animal',
  ],
  tr: [
    'ayak izi', 'ayak izleri', 'izler', 'adımlar', 'yürüyüş izi', 'adım sayısı', 'çıplak ayak',
    'izini sür', 'takip et izleri', 'yalın ayak', 'karbon ayak izi', 'gezinme geçmişi izleri',
    'kumdaki iz', 'iki ayak', 'biri buradan geçmiş', 'karda iz bırakmış', 'yere basınca çıkan',
    'ıslak ayakla basmak', 'kumsalda yürümüş', 'peşinden gitmek', 'iz sürücü', 'dedektif', 'kadem',
    'adımlarımız', 'yolculuğumuz', 'tarihçemiz', 'ziyaret edilen yerler', 'dijital ayak izi',
    'bebek ayak izi',
  ],
};
