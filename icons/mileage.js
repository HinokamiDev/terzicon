import { circle, maxRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Mileage', tr: 'Kilometre' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['odometer', 'kilometers', 'miles driven', 'mileage limit'],
    tr: ['kilometre sayacı', 'kilometre göstergesi', 'km', 'kilometre sınırı'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const r = round(8.6 - half);
  return {
    body: [path(rect(2, 14.2, 20, 7.8), maxRadius(p, 2.4))],
    details: p.simple ? ['M12 14.2V22'] : ['M8.7 14.2V22M15.3 14.2V22'],
    lines: [
      `M${round(12 - r)} 11.2V10.6A${r} ${r} 0 0 1 ${round(12 + r)} 10.6V11.2`,
      'M12 10.8L15.4 7',
    ],
    solid: [circle(12, 10.6, 1.5)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'how many miles', 'daily mileage', 'unlimited mileage', 'extra mileage fee', 'km per day',
    'low mileage', 'distance driven', 'trip meter', '200 km a day', 'miles on the clock',
    'mileage allowance', 'how far it has gone', 'kilometer limit', 'over the limit',
  ],
  tr: [
    'kaç km', 'kaç kilometrede', 'günlük kilometre', 'kilometre hakkı', 'kilometre aşımı',
    'kilometre başına ücret', 'sınırsız kilometre', 'ne kadar yol yapmış', 'düşük kilometre',
    'yapılan yol', 'kaç bin km', 'kilometresi kaç', 'günde 200 km', 'yol hakkım', 'km sınırı',
  ],
};
