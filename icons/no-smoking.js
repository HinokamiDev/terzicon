import { circle, round } from '#draw';

export const about = {
  name: { en: 'No smoking', tr: 'Sigara içilmez' },
  topic: 'Health',
  sectors: ['travel', 'health', 'food'],
  words: {
    en: ['smoke free', 'non smoking', 'smoking prohibited'],
    tr: ['sigara yasağı', 'dumansız alan', 'sigara içmek yasak'],
  },
};

export function draw(p) {
  // The cigarette is cut along the bar, with the same air on both sides.
  const air = round((p.weight / 2 + 1.25) * 1.414);
  const [top, bottom] = [11.6, 14.6];
  return {
    body: [circle(12, 12, 10)],
    details: ['M4.4 4.4L19.6 19.6', 'M16.4 8.7C16.4 6.6 12.8 7.8 12.8 5.7'],
    dots: [
      `M6 ${top}H${round(top - air)}L${round(bottom - air)} ${bottom}H6z`,
      `M${round(top + air)} ${top}H18V${bottom}H${round(bottom + air)}z`,
    ],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'no smoking', 'smoking ban', 'no cigarettes', 'stop smoking', 'non smoking room',
    'smoking not allowed', 'tobacco free', 'crossed cigarette', 'no smoking sign',
    'please do not smoke', 'no smoking indoors', 'smoke free building', 'no vaping or smoking',
    'smoke free area', 'cigarette ban', 'crossed out cigarette', 'do not smoke', 'airplane rule',
    'red circle warning', 'quit smoking app', 'hospital sign', 'cigarette with a slash',
    'put out your cigarette', 'cigarette in red circle',
  ],
  tr: [
    'duman yasak', 'sigarasız alan', 'tütün yasağı', 'üstü çizili sigara', 'sigara içmeyin',
    'dumansız hava sahası', 'sigara içilmeyen oda', 'burada içilmez', 'sigara karşıtı',
    'sigara içmeyen', 'dumansız', 'içeride sigara içilmez', 'kapalı alanda yasak',
    'lütfen sigara içmeyiniz', 'sigara içmeyiniz', 'burada sigara yasak',
    'kırmızı daire içinde sigara', 'kapalı alan yasağı', 'otel odası sigarasız', 'uçakta yasak',
    'sigarasız hayat', 'hastane uyarı levhası', 'sigarayı bırak', 'sigaraya çarpı',
    'sigarayı söndürün', 'üstünde çizgi olan sigara', 'sigara içilmez levhası',
  ],
};
