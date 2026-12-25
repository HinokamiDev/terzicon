import { capInset, circle, evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Drone', tr: 'Drone' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['quadcopter', 'aerial camera', 'uav'],
    tr: ['insansız hava aracı', 'havadan çekim', 'uçan kamera'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M${round(2 + capInset(p))} 5H${round(9 - capInset(p))}M${round(15 + capInset(p))} 5H${round(22 - capInset(p))}`,
      line(
        [
          [5.5, 5],
          [5.5, 10.6],
          [8, 10.6],
        ],
        evenRadius(p, 1),
      ),
      line(
        [
          [18.5, 5],
          [18.5, 10.6],
          [16, 10.6],
        ],
        evenRadius(p, 1),
      ),
      `M8.4 15L${round(6 + capInset(p) * 0.4)} ${round(20 - capInset(p))}M15.6 15L${round(18 - capInset(p) * 0.4)} ${round(20 - capInset(p))}`,
    ],
    body: [path(rect(7.4, 7.8, 9.2, 7.8), evenRadius(p, 2.2))],
    dots: [circle(12, 11.7, 1.5)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'uav', 'aerial', 'aerial shot', 'flying camera', 'camera drone', 'fly', 'unmanned',
    'propellers', 'drone delivery', 'remote aircraft', 'overhead view', 'wedding video from above',
    'buzzing thing in the sky', 'birds eye video', 'drone pilot', 'crop spraying',
    'crashed my drone', 'four rotors', 'real estate aerial photos', 'roof inspection',
    'mapping from the air', 'no fly zone', 'hobby flying toy',
  ],
  tr: [
    'drone', 'dron', 'insansız hava aracı', 'iha', 'uçan kamera', 'dört pervaneli', 'havadan çekim',
    'hava çekimi', 'pervaneli cihaz', 'uzaktan kumandalı uçak', 'drone ile teslimat', 'quadcopter',
    'havadan görüntü', 'uçurmak', 'drone kamera', 'düğün çekimi yukarıdan',
    'tepemizde vızıldayan alet', 'dronum düştü', 'pilotluk belgesi', 'uçan robot', 'tarla ilaçlama',
    'dört kollu helikopter', 'kuş bakışı video', 'arazi haritalama', 'emlak tanıtım çekimi',
    'insansız uçak', 'siha', 'oyuncak uçan şey', 'kumandayla havalanan',
    'çatı kontrolü uçan kamerayla', 'dıron',
  ],
};
