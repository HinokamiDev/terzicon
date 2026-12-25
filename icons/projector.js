import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Projector', tr: 'Projeksiyon' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['beamer', 'home cinema', 'slide projector'],
    tr: ['projektör', 'ev sineması', 'perdeye yansıt'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 8.4, 20, 10.4), evenRadius(p, 2))],
    details: [circle(15.8, 13.6, p.simple ? 2 : 2.2), 'M5.8 13.6H9.6'],
    lines: [
      `M5.6 18.8V${round(21.4 - capInset(p))}M18.4 18.8V${round(21.4 - capInset(p))}`,
      `M15.8 5.4V${round(2 + capInset(p))}M11 5.8L${round(9.4 + capInset(p) * 0.3)} ${round(2.8 + capInset(p) * 0.6)}M20 5.8L${round(21 - capInset(p) * 0.6)} ${round(2.8 + capInset(p) * 0.6)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'projection', 'projecting device', 'project onto wall', 'movie on the wall', 'home theater',
    'movie night', 'portable projector', 'mini projector', 'presentation projector',
    'slideshow device', 'big screen experience', 'outdoor cinema', 'throw image on screen',
    'cast to big screen', 'lumens', 'ceiling mounted device', 'classroom projector',
    'cinema at home', 'film projector', 'beam a movie', 'projector screen',
  ],
  tr: [
    'projeksiyon cihazı', 'projeksiyon aleti', 'yansıtıcı cihaz', 'duvara görüntü yansıtan',
    'perdeye film yansıtmak', 'duvarda film izlemek', 'evde sinema keyfi',
    'ışık saçan mercekli kutu', 'barkovizyon', 'slayt gösterici', 'sunum cihazı', 'sunum yansıt',
    'toplantı odası yansıtıcı', 'sınıfta yansıtmak', 'maçı büyük perdede', 'dev ekran keyfi',
    'açık hava sineması', 'taşınabilir projektör', 'mini projeksiyon', 'lümen',
    'tavana asılan cihaz', 'ekran yansıtma', 'film gecesi', 'gösterim yap', 'perde ve cihaz',
    'sinevizyon gösterimi',
  ],
};
