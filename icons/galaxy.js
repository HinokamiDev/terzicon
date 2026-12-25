import { ellipse, round, sparkle } from '#draw';

export const about = {
  name: { en: 'Galaxy', tr: 'Galaksi' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['milky way', 'universe', 'cosmos', 'spiral galaxy'],
    tr: ['samanyolu', 'gökada', 'evren', 'kozmos'],
  },
};

const TILT = -0.5;

/** One arm: a spiral on a tilted disk, as a smooth curve through its points. */
function arm(start) {
  const at = (i) => {
    const angle = start + i * 0.56;
    const r = 1.2 + i * 1.3;
    const [x, y] = [r * Math.cos(angle), r * 0.66 * Math.sin(angle)];
    return [
      12 + x * Math.cos(TILT) - y * Math.sin(TILT),
      12 + x * Math.sin(TILT) + y * Math.cos(TILT),
    ];
  };
  const spot = (i, pull = 0) => {
    const [before, here, after] = [at(i - 1), at(i), at(i + 1)];
    return here.map((n, k) => round(n + (pull * (after[k] - before[k])) / 6)).join(' ');
  };
  let data = `M${spot(0)}`;
  for (let i = 1; i < 8; i++) data += `C${spot(i - 1, 1)} ${spot(i, -1)} ${spot(i)}`;
  return data;
}

export function draw() {
  return {
    solid: [ellipse(3, 2.4, -29), sparkle(4.6, 4.6, 2.7), sparkle(19.4, 19.4, 2.7)],
    lines: [arm(0), arm(Math.PI)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'galaxy', 'milky way', 'universe', 'cosmos', 'nebula', 'spiral galaxy', 'deep space', 'stellar',
    'outer space', 'star cluster', 'black hole', 'swirl of stars', 'science fiction',
    'far far away', 'infinite', 'light years away', 'starry sky', 'night sky', 'space', 'astronomy',
    'stargazing', 'stars', 'observatory',
  ],
  tr: [
    'galaksi', 'gökada', 'samanyolu', 'uzay', 'evren', 'yıldız kümesi', 'bulutsu', 'kozmos',
    'sarmal galaksi', 'sonsuzluk', 'derin uzay', 'spiral yıldızlar', 'uzay teması', 'kara delik',
    'ışık yılı uzakta', 'bilim kurgu', 'andromeda', 'gökbilim', 'yıldız girdabı',
    'yıldızlı gökyüzü', 'gece gökyüzü', 'yıldızlar', 'astronomi', 'yıldız kuşağı', 'gözlemevi',
    'yıldız izlemek', 'gece manzarası',
  ],
};
