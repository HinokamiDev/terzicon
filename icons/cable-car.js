import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Cable car', tr: 'Teleferik' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['gondola', 'ski lift', 'mountain lift'],
    tr: ['kayak merkezi', 'telesiyej', 'dağa çık'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(3.6, 9.4, 16.8, 12.6), evenRadius(p, 3))],
    lines: [
      `M${round(2.3 + capInset(p))} 6L${round(21.7 - capInset(p))} ${round(3 + capInset(p) * 0.4)}`,
      'M12 4.6V9.6',
    ],
    details: ['M3.6 15.8H20.4', 'M12 9.4V15.8'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ropeway', 'aerial tramway', 'chairlift', 'cabin on a wire', 'hanging cabin',
    'ride to the summit', 'ski resort lift', 'get up the mountain', 'cable way', 'scenic ride',
    'lift tickets', 'mountain station', 'aerial lift', 'sky ride', 'ski holiday', 'viewpoint ride',
    'cable car times', 'car on a rope', 'alpine transport', 'ride above the valley',
  ],
  tr: [
    'havai hat', 'telde giden kabin', 'dağa çıkan kabin', 'asılı vagon', 'halatla çıkılan',
    'zirveye ulaşım', 'teleferik bileti', 'teleferik saatleri', 'kayak lifti', 'gondol',
    'tepeye nasıl çıkılır', 'manzara turu', 'dağ turizmi', 'yayla ulaşımı', 'kayak pisti ulaşım',
    'teleferik istasyonu', 'havada giden araç', 'kabinle yukarı', 'uludağa çıkış', 'seyir tepesi',
    'yürümeden tepeye', 'kayak tatili', 'asma vagon', 'iple çekilen kabin', 'dağ asansörü',
    'kış sporları merkezi',
  ],
};
