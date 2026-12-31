import { capInset, circle, evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Submarine', tr: 'Denizaltı' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['sub', 'U-boat', 'underwater vessel'],
    tr: ['denizaltı gemisi', 'sualtı aracı', 'dalgıç gemi'],
  },
};

/** Round hull, tower with a periscope, portholes and a propeller. */
export function draw(p) {
  return {
    body: [
      'M3.4 15.4C6 12.6 8.6 11.4 11 11.4H17A5 5 0 0 1 17 21.4H11C8.6 21.4 6 20.2 3.4 17.4z',
      path(
        [
          [10, 7.2],
          [16.4, 7.2],
          [16.4, 13.4, 0],
          [10, 13.4, 0],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    dots: (p.simple ? [11.4, 16] : [9.8, 13.4, 17]).map((x) => circle(x, 16.4, 1.2)),
    lines: [
      line(
        [
          [13.2, 8],
          [13.2, round(2 + p.weight / 2)],
          [round(17.4 - capInset(p)), round(2 + p.weight / 2)],
        ],
        evenRadius(p, 1),
      ),
      `M3 ${round(12.4 + capInset(p))}V${round(20.4 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'submarine', 'sub', 'periscope', 'underwater ship', 'torpedo', 'u boat', 'underwater vessel',
    'navy', 'deep sea', 'dive ship', 'submersible', 'nautilus', 'under the sea',
    'underwater exploration', 'yellow submarine', 'sonar', 'beatles song', 'boat that dives',
    'ship below surface', 'round windows vessel', 'titan', 'up periscope', 'long sandwich',
    'military sea vessel', 'dives deep',
  ],
  tr: [
    'denizaltı', 'denizaltı gemisi', 'periskop', 'suyun altından giden gemi', 'torpido',
    'sualtı aracı', 'donanma', 'deniz kuvvetleri', 'derin deniz', 'batiskaf', 'su altı keşfi',
    'denizin dibine inmek', 'dalan gemi', 'sonar', 'sarı denizaltı', 'askeri denizaltı',
    'denizin altında giden araç', 'su altı gemisi', 'yuvarlak pencereli gemi', 'üstünde periskop',
    'dalabilen gemi', 'nautilus', 'titanik gezisi', 'deniz altında yaşam', 'mavi vatan',
    'batırıp çıkaran', 'uzun oval gemi', 'torpido atan', 'gölcük tersanesi',
  ],
};
