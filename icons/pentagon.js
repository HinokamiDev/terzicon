import { around, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Pentagon', tr: 'Beşgen' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['five sided shape', 'regular pentagon', 'five corners'],
    tr: ['beş kenarlı şekil', 'düzgün beşgen', 'beş köşeli'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 2.6);
  const r = 10.7 + soft.radius * 0.24;
  return {
    body: [
      path(
        around(5, (a) => [round(12 + r * Math.cos(a)), round(12.8 + r * Math.sin(a))]),
        soft,
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pentagon shape', 'pentagon outline', 'shape with five sides', 'five angles', 'polygon',
    'polygon tool', 'draw a pentagon', '5 sided polygon', 'geometry pentagon', 'house shaped',
    'soccer ball patch', 'regular polygon', 'home plate shape', 'five equal sides',
    'how many sides', 'polygon with 5 corners', 'one less than hexagon', 'shape on a football',
    'us defense building', 'looks like a little house', 'pentagonal', '5 gon', 'geometry homework',
    'inside of a star', 'angles add to 540', 'badge shape', 'baseball home base',
    'radar chart frame',
  ],
  tr: [
    'beşgen şekli', 'beşgen çiz', 'beş kenarlı', 'beş köşe', 'beş açılı', 'çokgen', 'çokgen aracı',
    'düzgün çokgen', 'beş kenarı eşit', 'kaç kenarı var', 'geometri beşgeni',
    'futbol topundaki siyah parça', 'ev gibi şekil', '5 kenarlı', '5 köşeli şekil',
    'beşgenin iç açıları', 'içi boş beşgen', 'futbol topunun üstündeki', 'çatısı olan ev şekli',
    'altıgenden bir eksik', 'amerikan savunma bakanlığı', 'beşli şekil', 'muhammes', 'bamya kesiti',
    'beş duvarlı oda', 'geometri ödevi', 'köşe sayısı beş', 'rozet şekli',
    'iç açıları beş yüz kırk', 'örümcek grafiği çerçevesi', 'yıldızın içindeki şekil',
  ],
};
