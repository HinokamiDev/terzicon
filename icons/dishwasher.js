import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Dishwasher', tr: 'Bulaşık makinesi' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['dishwasher safe', 'wash dishes', 'dishes'],
    tr: ['bulaşık', 'makinede yıkanabilir', 'bulaşık yıkama'],
  },
  aliases: { sfSymbols: ['dishwasher'] },
};

export function draw(p) {
  return {
    body: [path(rect(3, 2, 18, 20), evenRadius(p, 2.4))],
    details: [
      'M3 7.4H21',
      'M7 18.2H17',
      ...(p.simple ? ['M9.6 12V18.2M14.4 12V18.2'] : ['M8.4 11V18.2M12 11V18.2M15.6 11V18.2']),
    ],
    dots: p.simple ? null : [circle(17.4, 4.8, 0.95)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dish washer', 'dishwashing machine', 'machine that washes plates', 'can it go in dishwasher',
    'machine washable tableware', 'no hand washing', 'dirty dishes piled up', 'hate washing up',
    'washing up', 'do the dishes', 'built in dishwasher', 'dishwashing cycle', 'clean plates',
    'load the dishwasher', 'kitchen appliance', 'white goods', 'easy to clean', 'easy clean',
    'wash cycle for dishes', 'plate washer',
  ],
  tr: [
    'bulaşık makinesi', 'bulaşık makinası', 'tabakları yıkayan makine', 'elde yıkamak istemiyorum',
    'kirli tabaklar birikti', 'bardakları makineye atabilir miyim', 'bu makineye girer mi',
    'makineye atılır', 'makinede yıkamaya uygun', 'elde yıkama gerekmez', 'mutfak beyaz eşyası',
    'ankastre bulaşık makinesi', 'solo bulaşık makinesi', 'bulaşık programı', 'bulaşıkları yıka',
    'tabak çanak yıkama', 'bulaşık derdi', 'makine dolu mu', 'bulaşıkları diz',
    'yıkama sepetli makine', 'beyaz eşya', 'mutfak aletleri', 'bulaşık yıkayıcı',
    'kolay temizlenir', 'temizliği pratik', 'yıkaması kolay',
  ],
};
