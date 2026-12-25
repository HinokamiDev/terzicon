import { circle, round } from '#draw';

export const about = {
  name: { en: 'Tire', tr: 'Lastik' },
  label: { en: 'Tires', tr: 'Lastik' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: { en: ['tyre', 'wheel', 'rim', 'tyres'], tr: ['tekerlek', 'jant'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: [
      circle(12, 12, 5.2),
      [0, 1, 2, 3, 4]
        .map((i) => {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          return `M12 12L${round(12 + 5.2 * Math.cos(a))} ${round(12 + 5.2 * Math.sin(a))}`;
        })
        .slice(0, p.simple ? 0 : 5)
        .join(''),
    ],
    ...(p.simple
      ? {
          dots: [circle(12, 12, 1.5)],
        }
      : {}),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tyre', 'tire', 'wheel', 'rim', 'car wheel', 'alloy wheel', 'flat tire', 'winter tyres',
    'tyre change', 'tire size', 'spare wheel', 'tyres', 'got a puncture', 'black rubber ring',
    'all season', 'tread', 'spare one in the trunk', 'wheel alignment', 'snow chains season',
    'air pressure', 'round thing on car', 'rotate and balance', 'hubcap', 'studded for snow',
  ],
  tr: [
    'lastik', 'tekerlek', 'jant', 'teker', 'oto lastik', 'kış lastiği', 'yaz lastiği',
    'lastik değişimi', 'lastiğim patladı', 'tekerlek ölçüsü', 'jant modeli', 'lastik oteli',
    'yuvarlak teker', 'araba tekeri', 'arabanın ayağı', 'havası indi', 'dört mevsim', 'rot balans',
    'diş derinliği', 'kabak', 'kar yağdı kaydım', 'yola değen siyah halka', 'stepne', 'çelik jant',
    'tekerin havasını bas', 'dönen siyah parça', 'lastikçi', 'tekerleri değiştireceğim', 'ebat seç',
    'patinaj',
  ],
};
