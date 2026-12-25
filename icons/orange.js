import { circle, round } from '#draw';

export const about = {
  name: { en: 'Orange', tr: 'Portakal' },
  topic: 'Food and drink',
  sectors: ['food', 'health'],
  words: {
    en: ['citrus', 'orange slice', 'mandarin'],
    tr: ['turunçgil', 'narenciye', 'mandalina'],
  },
};

/** Rounded wedge of the cut fruit between two angles. */
function segment(cx, cy, from, to, near, far) {
  const at = (angle, r) => {
    const a = (angle * Math.PI) / 180;
    return `${round(cx + r * Math.cos(a))} ${round(cy + r * Math.sin(a))}`;
  };
  const mid = (from + to) / 2;
  return `M${at(mid, near)}L${at(from, far - 0.5)}Q${at(from + 1, far)} ${at(from + 8, far)}A${far} ${far} 0 0 1 ${at(to - 8, far)}Q${at(to - 1, far)} ${at(to, far - 0.5)}z`;
}

export function draw(p) {
  const far = round(8.6 - p.weight - (p.simple ? 1.3 : 0.9));
  const count = p.simple ? 5 : 6;
  const step = 360 / count;
  const half = p.simple ? 13 : 9;
  return {
    // The cut face shows the segments; the leaf keeps it from being a wheel.
    body: [circle(12, 13.4, 8.6)],
    dots: Array.from({ length: count }, (_, i) =>
      segment(12, 13.4, i * step - 90 + half, (i + 1) * step - 90 - half, p.simple ? 2 : 1.5, far),
    ),
    solid: ['M12.2 4C12.8 1.8 15.2 1 18.4 1.8C17.6 4.6 15.2 5.4 12.2 4z'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'orange', 'oranges', 'citrus', 'citrus fruit', 'orange slice', 'orange juice', 'vitamin c',
    'fresh squeezed', 'tangerine', 'clementine', 'winter fruit', 'juicy fruit', 'orange flavor',
    'peel an orange', 'good for a cold', 'half an orange', 'fruit', 'zest', 'blood orange',
    'navel orange', 'satsuma', 'got a cold need vitamins', 'marmalade', 'peel and segments',
    'florida', 'grapefruit', 'round fruit in slices', 'squeeze for breakfast', 'orange grove',
    'orange blossom',
  ],
  tr: [
    'portakal', 'portakal dilimi', 'mandalina', 'turunçgil', 'narenciye', 'c vitamini',
    'portakal suyu', 'taze sıkılmış', 'kış meyvesi', 'finike portakalı', 'portakallı',
    'kesilmiş portakal', 'grip olunca', 'sulu meyve', 'portakal kabuğu', 'manav', 'meyve',
    'greyfurt', 'portakal aroması', 'portukal', 'portağal', 'washington portakal',
    'hasta olunca yenen', 'içi dilim dilim', 'soyması zor yuvarlak', 'kan portakalı', 'antalya',
    'kışın sobada kabuğu', 'reçeli yapılan', 'vitamin deposu', 'turuncu meyve', 'soyulmuş dilimler',
    'narenciye bahçesi', 'bergamot', 'portakal çiçeği',
  ],
};
