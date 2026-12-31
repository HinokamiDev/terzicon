import { capInset, circle, evenRadius, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Trolleybus', tr: 'Troleybüs' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['trolley bus', 'electric bus', 'trackless trolley'],
    tr: ['elektrikli otobüs', 'troleybüs hattı', 'boynuzlu otobüs'],
  },
};

/** The bus with two poles that lean back to the wire. */
export function draw(p) {
  const wire = round(2 + p.weight / 2);
  return {
    body: [path(rect(2, 8, 20, 10.6), evenRadius(p, 2.2))],
    gap: [circle(7.4, 19.4, 3.8), circle(16.6, 19.4, 3.8)],
    details: p.simple ? null : ['M2 14H22M8.6 8V14M15.4 8V14'],
    dots: p.simple
      ? [path(rect(3.4 + p.weight, 9.4 + p.weight, 17.2 - 2 * p.weight, 2.4), noRadius(p))]
      : null,
    solid: [7.4, 16.6].map((x) => circle(x, 19.6, 2.1)),
    lines: [
      `M${round(3 + capInset(p))} ${wire}H${round(21 - capInset(p))}`,
      `M11.8 8.8L6.6 ${wire}M18.6 8.8L13.4 ${wire}`,
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'trolleybus', 'trolley bus', 'electric bus', 'overhead wires', 'trolley', 'bus with poles',
    'tram bus', 'green transport', 'bus on wires', 'trackless trolley', 'wired bus',
    'trolley poles', 'zero emission bus', 'catenary bus', 'two poles on roof',
    'bus attached to cables', 'soviet city transport', 'tram without rails', 'bus with antennas',
    'public transit', 'connected to power line', 'seattle bus', 'roof rods', 'quiet city bus',
  ],
  tr: [
    'troleybüs', 'elektrikli otobüs', 'telden beslenen otobüs', 'boynuzlu otobüs',
    'hat üstü elektrik', 'nostaljik otobüs', 'troley', 'tramvay benzeri otobüs', 'çevreci ulaşım',
    'telli otobüs', 'elektrikle giden otobüs', 'havai hat', 'troleybüs durağı', 'troleybüs seferi',
    'tepesinde iki çubuk olan', 'tepeden elektrik alan', 'malatya trambüs', 'trambüs',
    'eski istanbul otobüsü', 'raysız tramvay', 'elektrik teline bağlı', 'çubukları tele değen',
    'tosun', 'kabloya bağlı otobüs', 'toplu taşıma', 'şanlıurfa trambüs', 'sessiz otobüs',
    'antenli otobüs',
  ],
};
