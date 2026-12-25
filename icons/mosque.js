import { capInset, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Mosque', tr: 'Cami' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['prayer times', 'minaret', 'place of worship'],
    tr: ['namaz vakitleri', 'ibadet yeri', 'minare', 'mescit'],
  },
};

export function draw(p) {
  return {
    body: [
      'M6.8 22V14.4C6.8 14 6.6 13.6 6.6 13A5.4 5.4 0 0 1 17.4 13C17.4 13.6 17.2 14 17.2 14.4V22z',
    ],
    dots: ['M10.2 22V18.6A1.8 1.8 0 0 1 13.8 18.6V22z'],
    solid: [2, 18.8].flatMap((x) => [
      path(
        [
          [x + 0.3, 9.4],
          [x + 1.6, 4],
          [x + 2.9, 9.4],
          [x + 2.9, 22],
          [x + 0.3, 22],
        ],
        noRadius(p),
      ),
      path(rect(x, 11, 3.2, 1.6), noRadius(p)),
    ]),
    lines: [`M12 8V${round(3.4 + capInset(p))}`],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mosque', 'masjid', 'prayer room', 'minaret', 'dome', 'muslim', 'place of worship', 'prayer',
    'religion', 'prayer hall', 'nearby mosque', 'where can i pray', 'friday prayer',
    'building with dome and tower', 'where muslims pray', 'call to prayer', 'jami',
    'islamic center', 'imam', 'ramadan timetable', 'eid prayer', 'ablution area',
    'mosque visiting hours',
  ],
  tr: [
    'cami', 'mescit', 'ibadethane', 'namaz', 'minare', 'kubbe', 'ibadet yeri', 'namaz kılacak yer',
    'islam', 'dini mekan', 'ezan', 'cuma namazı', 'yakındaki cami', 'namaz vakti', 'mescit nerede',
    'namaz kılmak istiyorum', 'ezan okunan yer', 'hocanın olduğu yer', 'kubbeli minareli bina',
    'müslümanların ibadet ettiği yer', 'camii', 'ulu cami', 'namazgah', 'imam hatip', 'teravih',
    'bayram namazı nerede kılınır', 'cenaze namazı', 'ramazan imsakiyesi', 'mihrap ve minber',
    'camiye yardım',
  ],
};
