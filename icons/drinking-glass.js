import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Drinking glass', tr: 'Bardak' },
  topic: 'Furniture and tableware',
  sectors: ['home', 'food'],
  words: {
    en: ['glass', 'tumbler', 'water glass'],
    tr: ['su bardağı', 'meşrubat bardağı', 'cam bardak', 'içecek'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4.6, 2],
          [19.4, 2],
          [17.6, 22],
          [6.4, 22],
        ],
        evenRadius(p, 1.9),
      ),
    ],
    details: ['M5.4 9.4H18.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'glass', 'glass of water', 'drinking cup', 'glassware', 'glass set', 'highball',
    'beverage glass', 'i am thirsty', 'drink water', 'water intake', 'water reminder',
    'how many glasses', 'empty glass', 'thing you drink from', 'cup without handle', 'drinks menu',
    'cold drinks', 'beverages', 'soft drinks', 'add a drink', 'by the glass',
  ],
  tr: [
    'bardak', 'bardak takımı', 'bardaklar', 'ayran bardağı', 'rakı bardağı', 'viski bardağı',
    'uzun bardak', 'bir bardak su', 'su içmek istiyorum', 'susadım', 'bir şey içeyim',
    'içine su konan cam', 'ağzı açık düz cam', 'kulpsuz içme kabı', 'içtiğimiz şey',
    'su içmeyi hatırlat', 'günlük su takibi', 'kaç bardak içtim', 'soğuk içecekler',
    'içecek menüsü', 'bardakta servis', 'sofraya bardak', 'züccaciye bardak', 'maşrapa',
    'yanında içecek ister misin', 'içecek ekle', 'meşrubatlar',
  ],
};
