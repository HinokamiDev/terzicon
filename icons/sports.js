import { maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Sports', tr: 'Spor' },
  topic: 'Clothing and care',
  sectors: ['electronics', 'health'],
  words: {
    en: ['fitness', 'dumbbell', 'gym', 'sport'],
    tr: ['spor salonu', 'dambıl', 'spor outdoor'],
  },
  aliases: { sfSymbols: ['dumbbell'] },
};

export function draw(p) {
  return {
    lines: ['M9.4 12H14.6'],
    body: [
      path(rect(4.4, 5.4, 5.4, 13.2), maxRadius(p, 1.5)),
      path(rect(14.2, 5.4, 5.4, 13.2), maxRadius(p, 1.5)),
    ],
    solid: [
      path(rect(2, 9.2, 1.8, 5.6), maxRadius(p, 0.8)),
      path(rect(20.2, 9.2, 1.8, 5.6), maxRadius(p, 0.8)),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: ['gym', 
    'sports', 'dumbbell', 'workout', 'exercise', 'weight training', 'weights', 'barbell',
    'training session', 'bodybuilding', 'strength', 'lose weight', 'get in shape', 'iron you lift',
    'build muscle', 'personal trainer', 'work out plan', 'join a gym', 'lifting', 'cardio',
    'keep fit', 'get stronger', 'sporting goods',
  ],
  tr: ['spor salonu', 
    'spor', 'dambıl', 'fitness', 'ağırlık', 'gym', 'spor salonu', 'egzersiz', 'antrenman', 'halter',
    'vücut geliştirme', 'spor outdoor', 'spor yapmak istiyorum', 'kas çalışması',
    'jimnastik salonu', 'spor malzemeleri', 'kilo vermek istiyorum', 'forma girmek',
    'göbeğim çıktı', 'kas yapmak', 'elde kaldırılan demir', 'iki ucu yuvarlak demir', 'idman',
    'pilates', 'salona yazılacağım', 'hareket et', 'kondisyon', 'kişisel antrenör', 'vücut çalış',
    'sağlıklı yaşam', 'spor aletleri', 'gülle',
  ],
};
