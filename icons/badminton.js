import { movePath, rotatePath } from '#draw';

export const about = {
  name: { en: 'Badminton', tr: 'Badminton' },
  topic: 'Games and culture',
  sectors: ['health', 'books'],
  words: {
    en: ['shuttlecock', 'birdie', 'racket sport'],
    tr: ['tüylü top', 'tüy top', 'raket sporu'],
  },
};

/** A shuttlecock on its way, cork first. */
export function draw(p) {
  const turn = (data) => movePath(rotatePath(data, 45), -0.8, 1.35, 0.98);
  return {
    body: [
      turn(
        'M9 15.4L4 4.2C4 1.6 7.6 1 9.2 3C10.2 1.2 13.8 1.2 14.8 3C16.4 1 20 1.6 20 4.2L15 15.4z',
      ),
    ],
    details: p.simple
      ? [turn('M9.2 3L10 8.4'), turn('M14.8 3L14 8.4')]
      : [turn('M9.2 3L11 14.6'), turn('M14.8 3L13 14.6')],
    solid: [turn('M8.8 17.2L15.2 17.2L15.2 18.8A3.2 3.2 0 0 1 8.8 18.8z')],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shuttlecock', 'birdie', 'racket', 'racquet', 'racket sport', 'indoor sport', 'net game',
    'smash', 'sports gear', 'badminton', 'badminton court', 'badminton lesson', 'feather ball',
    'play badminton', 'garden game', 'shuttle', 'light racket', 'doubles match',
    'like tennis but with feathers', 'backyard racket game', 'plastic birdie', 'book a court',
    'bird stuck in the tree', 'cone with feathers', 'restring racket', 'pe class racket game',
    'olympic racket sport', 'battledore', 'overhead smash', 'badminton club',
  ],
  tr: [
    'badminton', 'tüy top', 'tüylü top', 'badminton raketi', 'raket sporu', 'fileli raket oyunu',
    'salon sporu', 'raket ve top', 'badminton dersi', 'hafif raket', 'badminton sahası',
    'badminton topu', 'bahçede raket oynamak', 'file üstünden atmak', 'badminton kursu', 'smaç',
    'çiftler maçı', 'raketle vurulan tüy', 'bedbinton', 'bedminton', 'tenise benzeyen tüylü oyun',
    'plastik tüylü top', 'piknikte raket oyunu', 'çin sporu', 'raketin teli koptu',
    'hafif topla file oyunu', 'kort kirala', 'salon kirala raket', 'tüylü külah',
    'beden dersi raket', 'okul turnuvası raket', 'feder top', 'raket al ver oynamak',
    'kaz tüyü top',
  ],
};
