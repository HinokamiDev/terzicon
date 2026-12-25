import { circle, ray, round } from '#draw';

export const about = {
  name: { en: 'Snow tire', tr: 'Kar lastiği' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['winter tire', 'winter tyres', 'snow tyres'],
    tr: ['kış lastiği', 'kışlık lastik', 'karlı hava lastiği'],
  },
};

export function draw(p) {
  const [x, y] = [16.8, 16.8];
  const weight = Math.min(p.weight, 1.7);
  const flake = [90, 30, 150].map((turn) => ray(x, y, turn, -5.2, 5.2, weight));
  // Small branches make a snowflake of the star. At 16 pixels there is no room for them.
  const branches = [0, 60, 120, 180, 240, 300].flatMap((turn) => {
    const angle = ((turn + 30) * Math.PI) / 180;
    const [a, b] = [round(x + 3 * Math.cos(angle)), round(y + 3 * Math.sin(angle))];
    return [turn - 20, turn + 80].map((way) => ray(a, b, way, 0, 2, weight * 0.8));
  });
  return {
    body: [circle(9.6, 9.6, 7.6)],
    details: [
      circle(9.6, 9.6, p.simple ? 2.2 : 2.6),
      ...(p.simple ? ['M9.6 2V7.4M2 9.6H7.4'] : []),
    ],
    gap: [circle(x, y, 6.6)],
    solid: p.simple ? flake : [...flake, ...branches],
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tires for winter', 'tire change season', 'snow chains', 'studded tires', 'drive in the snow',
    'mandatory winter tires', 'slippery road tires', 'tire and snowflake', 'cold weather tires',
    'wheel in the snow',
  ],
  tr: [
    'kış lastiği zorunluluğu', 'kar lastiği taktır', 'arabada kar lastiği var mı',
    'lastikleri değiştirme zamanı', 'karda giden lastik', 'zincir', 'kışa hazırlık',
    'dört mevsim lastik', 'lastik oteli', 'buzda kaymayan lastik', 'lastik ve kar', 'kayak yolu',
  ],
};
