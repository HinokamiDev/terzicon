import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Tank', tr: 'Tank' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['military tank', 'armored vehicle', 'army tank'],
    tr: ['askerî tank', 'zırhlı araç', 'paletli araç'],
  },
};

/** Turret and barrel on a hull that sits right on a wide track with its wheels. */
export function draw(p) {
  // Wheels shrink a little in heavy brands so that the track stays open.
  const wheel = round(Math.max(1, Math.min(1.4, 3.4 - p.weight)));
  return {
    body: [
      path(rect(2, 11.4, 20, 9.6), { ...p, corners: null, sharp: false, radius: 4.8 }),
      path(
        [
          [6, 3, 0.8],
          [13.4, 3, 0.8],
          [14.6, 10, 0],
          [4.8, 10, 0],
        ],
        evenRadius(p, 2),
      ),
    ],
    dots: [6.8, 12, 17.2].map((x) => circle(x, 16.4, wheel)),
    solid: [
      path(
        [
          [4.8, 8.6],
          [18.2, 8.6],
          [20.4, 13, 0],
          [3.6, 13, 0],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    lines: [`M13.6 5.6H${round(22 - capInset(p))}`],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tank', 'army tank', 'military tank', 'armored vehicle', 'battle tank', 'military', 'army',
    'tracked vehicle', 'armor', 'defense industry', 'war game', 'strategy game', 'war museum',
    'military vehicle', 'turret', 'soldier', 'war', 'tank game', 'long gun barrel',
    'world of tanks', 'rolls on tracks', 'heavy armored machine', 'shoots shells', 'leopard',
    'sherman', 'battlefield', 'army machine', 'turret turns',
  ],
  tr: [
    'tank', 'askeri tank', 'zırhlı araç', 'paletli araç', 'ordu', 'askeriye', 'savunma sanayi',
    'askeri araç', 'savaş oyunu', 'strateji oyunu', 'tank oyunu', 'zırhlı birlik', 'muharebe tankı',
    'savaş', 'asker', 'kara kuvvetleri', 'paletli', 'savaş müzesi', 'namlulu askeri araç', 'altay',
    'paletle giden', 'top atan araç', 'kulesi dönen araç', 'uzun namlulu', 'world of tanks',
    'ağır silahlı araç', 'zırhlı', 'cephede ilerleyen', 'leopard', 'askeri geçit', 'tankçı',
    'demir yığını araç',
  ],
};
