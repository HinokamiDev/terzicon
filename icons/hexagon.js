import { around, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Hexagon', tr: 'Altıgen' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['six sided shape', 'regular hexagon', 'honeycomb cell'],
    tr: ['altı kenarlı şekil', 'düzgün altıgen', 'petek gözü'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 2.6);
  const r = 10.4 + soft.radius * 0.15;
  return {
    body: [
      path(
        around(6, (a) => [round(12 + r * Math.cos(a)), round(12 + r * Math.sin(a))]),
        soft,
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hexagon shape', 'hexagon outline', 'shape with six sides', 'six corners', 'hexagonal',
    'hex shape', 'hex tile', 'honeycomb shape', 'bolt head shape', 'nut shape', 'draw a hexagon',
    '6 sided polygon', 'geometry hexagon', 'hex grid', 'beehive cell', 'pencil end shape',
    'polygon with 6 sides', 'board game tile', 'what bees make', 'bathroom tile shape',
    'end of a pencil', 'shape of a nut', 'benzene ring', 'honeycomb pattern', 'hexagon shelf',
    'strategy map tile', 'tessellating shape', 'shape after pentagon', 'allen key shape',
  ],
  tr: [
    'altıgen şekli', 'altıgen çiz', 'altı kenarlı', 'altı köşeli', 'altı köşe', 'petek şekli',
    'bal peteği hücresi', 'arı peteği şekli', 'somun şekli', 'cıvata başı şekli', 'altıgen karo',
    'geometri altıgeni', '6 kenarlı', '6 köşeli şekil', 'altıgen çerçeve', 'çokgen altı kenar',
    'içi boş altıgen', 'altıgenin alanı', 'arının yaptığı', 'bal çerçevesindeki gözler',
    'banyo fayansı şekli', 'kurşun kalemin kesiti', 'anahtarla sıkılan somun', 'hekzagon',
    'heksagon', 'altılı şekil', 'müseddes', 'altıgen raf', 'petek desen', 'benzen halkası',
    'strateji oyunu karesi', 'kaç köşesi var altı', 'bahçe taşı altıgen',
  ],
};
