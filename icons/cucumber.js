import { circle, round } from '#draw';

export const about = {
  name: { en: 'Cucumber', tr: 'Salatalık' },
  topic: 'Food and drink',
  sectors: ['food', 'health'],
  words: {
    en: ['pickle', 'gherkin', 'cucumber slice', 'green vegetable'],
    tr: ['hıyar', 'turşuluk', 'kornişon', 'yeşil sebze'],
  },
};

const seed = (x, y, turn) => {
  const a = (turn * Math.PI) / 180;
  const at = (u, v) =>
    `${round(x + u * Math.cos(a) - v * Math.sin(a))} ${round(y + u * Math.sin(a) + v * Math.cos(a))}`;
  return `M${at(0.5, 0)}C${at(1.3, -1)} ${at(2.7, -0.9)} ${at(2.7, 0)}C${at(2.7, 0.9)} ${at(1.3, 1)} ${at(0.5, 0)}z`;
};

/** Cut open toward the viewer. A whole one would be a pickle; the seeds tell. */
export function draw(p) {
  const r = round(6.4 - p.weight / 2);
  return {
    body: [
      'M4.454 10.561L14.179 2.942A4.9 4.9 0 0 1 21.058 9.821L13.439 19.546A6.4 6.4 0 1 1 4.454 10.561z',
    ],
    details: [circle(8.4, 15.6, r), ...(p.simple ? [] : ['M13 7.8L14.2 6.8M17.2 10L18.2 8.8'])],
    // The arc runs past both edges, so that nothing thin is left there.
    cutouts: [
      'M3.8 9.9A7.3 7.3 0 0 1 14.1 20.2',
      ...(p.simple ? [] : ['M14.4 7L15.2 6.4M17.6 9.6L18.2 8.8']),
    ],
    dots: [-90, 30, 150].map((t) => seed(8.4, 15.6, t)),
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cucumbers', 'sliced cucumber', 'pickles', 'pickled cucumber', 'pickle jar', 'salad ingredient',
    'crunchy vegetable', 'cuke', 'tzatziki', 'cucumber water', 'eye mask slices', 'raw vegetable',
    'low calorie snack', 'greengrocer', 'long green vegetable', 'cool as a cucumber',
    'vegetable with seeds', 'spa eye slices', 'tzatziki ingredient', 'green round slices',
    'crunchy watery vegetable', 'detox water', 'sandwich slices', 'pickling',
    'green sliced vegetable', 'slices with small seeds',
  ],
  tr: [
    'salatalıklar', 'salatalık dilimi', 'dilimlenmiş salatalık', 'çengelköy hıyarı',
    'badem salatalık', 'turşu', 'salatalık turşusu', 'cacık', 'salata malzemesi', 'çoban salata',
    'söğüş', 'taze sebze', 'çıtır sebze', 'uzun yeşil sebze', 'göze salatalık koymak',
    'serinletici sebze', 'manav', 'düşük kalorili', 'cacığın içindeki', 'göz üstüne konan dilim',
    'çoban salatası malzemesi', 'yuvarlak yeşil dilimler', 'soyulup yenen', 'ferah sulu sebze',
    'kahvaltı tabağındaki yeşil', 'detoks suyu', 'yüz maskesi dilimi', 'çengelköy bademi',
    'tuzlayıp yenen', 'turşu yapmak',
  ],
};
