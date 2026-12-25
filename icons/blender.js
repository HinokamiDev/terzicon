import { circle, evenRadius, ground, path } from '#draw';

export const about = {
  name: { en: 'Blender', tr: 'Blender' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['food processor', 'smoothie maker', 'mixer'],
    tr: ['mutfak robotu', 'rondo', 'smoothie', 'karıştırıcı'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5.4, 4.4],
          [18.6, 4.4],
          [16.6, 14.6],
          [7.4, 14.6],
        ],
        evenRadius(p, 1.2),
      ),
      path(
        [
          [7.4, 14.6],
          [16.6, 14.6],
          [19, 22],
          [5, 22],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [ground(p, 4.4, 19.6, 4.4)],
    dots: [circle(12, 18.4, 1.3)],
    details: p.simple ? null : ['M14.6 8.4H18M14.2 11.4H17.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'liquidizer', 'liquidiser', 'hand blender', 'immersion blender', 'stick blender', 'grinder',
    'juicer', 'puree maker', 'make a smoothie', 'crush ice', 'blend fruits', 'milkshake maker',
    'mix ingredients', 'spinning blades in jar', 'small kitchen appliance', 'soup maker',
    'baby food blender', 'make it smooth', 'kitchen gadget', 'shake maker',
  ],
  tr: [
    'blender', 'mikser', 'el blenderi', 'sürahili blender', 'meyve parçalayıcı',
    'mutfak karıştırıcı', 'chopper', 'rende ve doğrayıcı', 'doğrayıcı', 'parçalayıcı',
    'püre yapma aleti', 'çorbayı ezme aleti', 'meyveleri püre yap', 'milkshake yapma', 'buz kırma',
    'bıçaklı hazne', 'meyve suyu yapan alet', 'içecek hazırlama makinesi', 'sos hazırlamak',
    'bebek maması ezme', 'öğütücü', 'çekip karıştıran', 'küçük ev aletleri', 'mutfak cihazı',
    'hepsini birbirine kat', 'karışım hazırla', 'pürüzsüz yap',
  ],
};
