import { circle, evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Binoculars', tr: 'Dürbün' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['look far', 'observe', 'spotting', 'sightseeing'],
    tr: ['uzağı gör', 'gözlem', 'keşif gezisi', 'safari'],
  },
  aliases: { sfSymbols: ['binoculars'] },
};

export function draw(p) {
  return {
    body: [circle(6.9, 15.6, 4.9), circle(17.1, 15.6, 4.9)],
    solid: [
      path(
        [
          [3.4, 11.6],
          [5.4, 3.4, 0.8],
          [9.8, 3.4, 0.8],
          [10.4, 11.6],
        ],
        evenRadius(p, 1.4),
      ),
      path(
        [
          [13.6, 11.6],
          [14.2, 3.4, 0.8],
          [18.6, 3.4, 0.8],
          [20.6, 11.6],
        ],
        evenRadius(p, 1.4),
      ),
      path(rect(8.8, 8, 6.4, 3), noRadius(p)),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'see far away things', 'two tubes for eyes', 'opera glasses', 'explore', 'explore nearby',
    'whats around here', 'search the horizon', 'keep an eye on', 'look closer', 'outdoor gear',
    'scouting', 'find opportunities', 'binoculars', 'field glasses', 'look far', 'sightseeing',
    'bird watching', 'scout', 'spyglass', 'viewpoint', 'lookout', 'observe', 'spy', 'safari view',
  ],
  tr: [
    'uzaktakini yakınlaştıran', 'iki gözle bakılan boru', 'gözüne tut bak', 'maçı uzaktan izle',
    'opera dürbünü', 'kuş izle', 'etrafı kolaçan et', 'araştır bul', 'şehri keşfet',
    'çevrede ne var', 'gözlem kulesi', 'iş arıyorum', 'av malzemeleri', 'yakından göreyim',
    'doğa gezisi', 'dürbün', 'uzağa bak', 'gözetlemek', 'keşif dürbünü', 'manzara seyri',
    'uzaktakini gör', 'kuş gözlemi', 'seyir noktası', 'gezilecek yer', 'iki mercekli',
    'safari dürbünü', 'izci', 'ufka bakmak', 'casus gibi bakmak',
  ],
};
