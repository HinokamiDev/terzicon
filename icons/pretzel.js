import { circle, mirrorPath, round } from '#draw';

export const about = {
  name: { en: 'Pretzel', tr: 'Pretzel' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['salted pretzel', 'soft pretzel', 'twisted bread', 'brezel'],
    tr: ['burgu kraker', 'tuzlu kraker', 'alman simidi', 'düğümlü hamur'],
  },
};

/** Right half of the rope: along the bottom, over the lobe, through the crossing, to its end. */
const ROPE = [
  [12, 20.2],
  [17.4, 20.2],
  [21, 16.2],
  [21, 10.6],
  [21, 6.2],
  [19.2, 3.8],
  [16.6, 3.8],
  [13.6, 3.8],
  [12.8, 7.6],
  [11.4, 11],
  [10.2, 14],
  [8.4, 16.8],
  [6, 19.8],
];
const text = ([x, y]) => `${round(x)} ${round(y)}`;

/** The rope at its real thickness: the curve moved sideways by `r`, out and back. */
function band(points, r) {
  const normal = ([a, b], [c, d]) => {
    const length = Math.hypot(c - a, d - b);
    return [(b - d) / length, (c - a) / length];
  };
  const between = (u, v) => {
    const k = 1 + u[0] * v[0] + u[1] * v[1];
    return [(u[0] + v[0]) / k, (u[1] + v[1]) / k];
  };
  const move = (by) => {
    const out = [];
    for (let i = 0; i + 3 < points.length; i += 3) {
      const [a, b, c, d] = points.slice(i, i + 4);
      const [first, middle, last] = [normal(a, b), normal(b, c), normal(c, d)];
      const add = ([x, y], [u, v]) => out.push([x + u * by, y + v * by]);
      if (!i) add(a, first);
      add(b, between(first, middle));
      add(c, between(middle, last));
      add(d, last);
    }
    return out;
  };
  const [go, back] = [move(r), move(-r).reverse()];
  const curve = (list) => `C${list.slice(1).map(text).join(' ')}`;
  return `M${text(go[0])}${curve(go)}A${r} ${r} 0 0 0 ${text(back[0])}${curve(back)}z`;
}

export function draw() {
  const half = `M${text(ROPE[0])}C${ROPE.slice(1).map(text).join(' ')}`;
  const mirrored = ROPE.map(([x, y]) => [24 - x, y]);
  return {
    lines: [half, mirrorPath(half)],
    // Filled, the rope gets as thick as the real thing and shows its salt.
    selected: {
      lines: null,
      body: [band(ROPE, 1.75), band(mirrored, 1.75)],
      dots: [
        [3.2, 9],
        [20.8, 9],
        [12, 20.2],
        [16.8, 3.9],
        [7.2, 3.9],
        [18, 17.6],
        [6, 17.6],
      ].map(([x, y]) => circle(x, y, 0.65)),
    },
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pretzels', 'pretzel stick', 'knot bread', 'bread knot', 'salty snack', 'baked snack',
    'beer snack', 'bavarian bread', 'german bakery', 'oktoberfest', 'ballpark snack',
    'cinnamon pretzel', 'street cart snack', 'bread with salt', 'twisted dough', 'crunchy snack',
    'vending machine snack', 'knot shaped bread', 'oktoberfest snack', 'three holes bread',
    'coarse salt snack', 'mall snack', 'bavaria', 'auntie annes', 'dough tied in loop',
    'heart shaped salty bread',
  ],
  tr: [
    'brezel', 'prezel', 'çubuk kraker', 'tuzlu çubuk', 'tuzlu atıştırmalık', 'düğüm şeklinde ekmek',
    'burgulu ekmek', 'kıvrımlı ekmek', 'bira yanı', 'alman ekmeği', 'bavyera', 'oktoberfest',
    'üstü tuzlu hamur', 'simit benzeri', 'unlu mamul', 'kraker', 'sinema atıştırmalığı',
    'kollarını kavuşturmuş hamur', 'üstü iri tuzlu', 'alman birahanesi', 'bira yanında kraker',
    'kıvrılmış hamur', 'üç delikli hamur', 'alman fırını', 'tuz taneli atıştırmalık',
    'amerikan sokak yiyeceği', 'kahverengi düğüm', 'kıvrık tuzlu ekmek', 'kalp gibi kıvrılmış',
    'üstünde tuz taneleri',
  ],
};
