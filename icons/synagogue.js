import { round } from '#draw';

export const about = {
  name: { en: 'Synagogue', tr: 'Sinagog' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['shul', 'Jewish temple', 'house of prayer'],
    tr: ['havra', 'Musevi tapınağı', 'Yahudi ibadethanesi'],
  },
};

/** The star sits on the front of the building: above the roof it became a nativity stable. */
export function draw(p) {
  const at = (r, d) =>
    `${round(12 + r * Math.cos((d * Math.PI) / 180))} ${round(9.6 + r * Math.sin((d * Math.PI) / 180))}`;
  const outline = Array.from({ length: 12 }, (_, i) => at(i % 2 ? 2.4 : 4.15, -90 + i * 30));
  const r = Math.min(p.radius, 1.2);
  return {
    body: [
      `M2 22V${round(14.8 + r)}${r ? `A${r} ${r} 0 0 1 ${2 + r} 14.8` : ''}H4.6V9.4A7.4 7.4 0 0 1 19.4 9.4V14.8H${22 - r}${r ? `A${r} ${r} 0 0 1 22 ${round(14.8 + r)}` : ''}V22z`,
    ],
    dots: ['M10.2 22V18.4A1.8 1.8 0 0 1 13.8 18.4V22z', `M${outline.join('L')}z`],
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'synagogue', 'shul', 'temple', 'jewish temple', 'judaism', 'jewish', 'place of worship',
    'star of david building', 'rabbi', 'shabbat', 'religion', 'nearby synagogue', 'torah',
    'bar mitzvah', 'where jews pray', 'hebrew school', 'six pointed star building',
    'jews pray here', 'hanukkah', 'jerusalem', 'jewish community', 'worship building', 'yom kippur',
    'kosher', 'jewish faith', 'passover',
  ],
  tr: [
    'sinagog', 'havra', 'musevi ibadethanesi', 'yahudi', 'musevilik', 'ibadet yeri',
    'davut yıldızlı bina', 'dini mekan', 'haham', 'şabat', 'inanç turizmi', 'yakındaki sinagog',
    'musevi tapınağı', 'tarihi sinagog', 'tevrat', 'yahudi ibadethanesi',
    'altı köşeli yıldızlı bina', 'yahudi tapınağı', 'yahudilerin ibadet yeri', 'musevilerin duası',
    'hahambaşılık', 'kudüs', 'neve şalom', 'kubbeli yıldızlı yapı', 'hanuka',
    'dua edilen yer yahudi', 'ibadethane', 'balat gezisi', 'musevi cemaat binası', 'musevi cemaati',
  ],
};
