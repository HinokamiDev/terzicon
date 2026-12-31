import { movePath, rotatePath } from '#draw';

export const about = {
  name: { en: 'Maracas', tr: 'Marakas' },
  topic: 'Sound and video',
  sectors: ['books'],
  words: {
    en: ['shaker', 'rattle', 'percussion'],
    tr: ['çıngırak', 'vurmalı çalgı', 'sallamalı çalgı'],
  },
};

// One rattle that stands on 12, moved so that it leans around the spot where the handles cross.
const lean = (data, degrees) => movePath(rotatePath(movePath(data, 0, -4.6), degrees), 0, 4.6);

const HEAD =
  'M12 1C14.8 1 16.5 4 16.5 6.9C16.5 9.7 14.5 11.6 12 11.6C9.5 11.6 7.5 9.7 7.5 6.9C7.5 4 9.2 1 12 1z';
const HANDLE = 'M10.7 11L10.9 21.2C10.9 22.8 13.1 22.8 13.1 21.2L13.3 11z';

/** Two rattles with crossed handles; the broad band keeps the pair from looking like scissors. */
export function draw() {
  const both = (data) => [lean(data, -33), lean(data, 33)];
  return {
    body: both(HEAD),
    dots: both('M8.3 5L15.7 5L15.7 8L8.3 8z'),
    solid: both(HANDLE),
    selected: { dots: both('M6 5L18 5L18 8L6 8z') },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'maracas', 'maraca', 'shaker instrument', 'rattle', 'percussion', 'latin music', 'salsa',
    'cha cha', 'shake rhythm', 'party instrument', 'mexican music', 'fiesta', 'rumba',
    'cinco de mayo', 'shake shake', 'shake to the beat', 'filled with beads',
    'two balls with handles', 'cuban music', 'baby rattle like', 'carnival rhythm',
    'pair of shakers', 'mexican party', 'taco night', 'chica chica',
  ],
  tr: [
    'marakas', 'çıngırak', 'sallanan çalgı', 'ritim aleti', 'latin müziği', 'dans müziği', 'fiesta',
    'parti çalgısı', 'sallayarak çalınan', 'vurmalı çalgı', 'samba', 'iki saplı top',
    'meksika çalgısı', 'salsa gecesi', 'ritim tutmak', 'içinde boncuk olan',
    'sallayınca ses çıkaran', 'çift çıngırak', 'bebek çıngırağı gibi', 'küba müziği', 'şıkır şıkır',
    'iki elde sallanan', 'meksika partisi', 'karnaval müziği', 'ritmik sallamak',
    'saplı yuvarlak çalgı', 'çekirdekli su kabağı', 'anaokulu müzik köşesi', 'marakas sallamak',
  ],
};
