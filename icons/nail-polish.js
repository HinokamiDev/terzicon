import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Nail polish', tr: 'Oje' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: { en: ['nail varnish', 'manicure', 'nails'], tr: ['tırnak', 'manikür', 'tırnak bakımı'] },
};

export function draw(p) {
  return {
    body: [path(rect(5.2, 11.2, 13.6, 10.8), evenRadius(p, 2.8))],
    solid: [
      path(
        [
          [9.2, 9.8],
          [10, 2],
          [14, 2],
          [14.8, 9.8],
        ],
        evenRadius(p, 0.9),
      ),
    ],
    details: p.simple ? null : ['M8.6 17.8H15.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'do my nails', 'little bottle with a brush', 'color for nails', 'gel polish',
    'nail polish remover', 'nail salon', 'hand care', 'french tips', 'painted nails',
    'book a manicure', 'beauty treatment', 'nail polish', 'manicure', 'nail care', 'nails',
    'nail varnish', 'beauty salon', 'cosmetics', 'pedicure', 'painting nails', 'self care',
    'makeup',
  ],
  tr: [
    'tırnaklarımı yaptıracağım', 'tırnak boyası', 'fırçalı küçük şişe', 'kalıcı oje',
    'oje çıkarıcı', 'aseton', 'tırnağa sürülen', 'el ayak bakımı', 'french', 'tırnak süsleme',
    'ellerim bakımlı dursun', 'düğüne hazırlık', 'kına gecesi hazırlığı',
    'güzellik merkezi randevusu', 'oje', 'oje sürmek', 'manikür', 'tırnak bakımı', 'tırnak',
    'kırmızı oje', 'güzellik salonu', 'kuaför', 'kozmetik', 'pedikür', 'nail art',
    'bakım yaptırmak', 'makyaj malzemesi', 'protez tırnak',
  ],
};
