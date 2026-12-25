import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Driver', tr: 'Sürücü' },
  topic: 'Vehicles',
  sectors: ['automotive', 'travel', 'logistics'],
  words: {
    en: ['chauffeur', 'person driving', 'motorist'],
    tr: ['şoför', 'araç sürücüsü', 'sürücü bilgileri'],
  },
};

/** A driver a little to the left, so that there is room for a sign at the head. */
export function drawBeside(p, sign) {
  const r = round(4.8 - p.weight / 2);
  return {
    body: [
      circle(9.4, 6, 3.8),
      path(
        [
          [2, 22, 0.5],
          [2, 12, { radius: 4.6 }],
          [16.8, 12, { radius: 4.6 }],
          [16.8, 22, 0.5],
        ],
        p,
      ),
    ],
    gap: [circle(9.4, 17.9, 6)],
    lines: [
      circle(9.4, 17.2, r),
      `M${round(9.4 - r)} 16.6H${round(9.4 + r)}`,
      `M9.4 16.6V${round(17.2 + r)}`,
      sign,
    ],
  };
}

export function draw(p) {
  const r = round(5.4 - p.weight / 2);
  return {
    body: [
      circle(12, 5.8, 3.8),
      path(
        [
          [2, 22, 0.5],
          [2, 11.4, { radius: 5 }],
          [22, 11.4, { radius: 5 }],
          [22, 22, 0.5],
        ],
        p,
      ),
    ],
    gap: [circle(12, 17.4, 6.8)],
    lines: [
      circle(12, 16.6, r),
      `M${round(12 - r)} 16H${round(12 + r)}`,
      `M12 16V${round(16.6 + r)}`,
    ],
  };
}
export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'who is driving', 'main driver', 'with a driver', 'person behind the wheel', 'driver details',
    'at the wheel', 'private driver', 'our drivers', 'driver wanted', 'become a driver',
    'minimum driver age', 'steering wheel and person', 'courier driver', 'driver profile',
  ],
  tr: [
    'şoförlü araç', 'arabayı kim kullanacak', 'direksiyondaki kişi', 'asıl sürücü', 'sürücü yaşı',
    'şoför aranıyor', 'şoförümüz', 'direksiyon başında', 'arabayı süren', 'sürücü adı', 'kaptan',
    'özel şoför', 'sürücü belgesi sahibi', 'sürücü ol',
  ],
};
