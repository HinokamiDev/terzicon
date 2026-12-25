import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Align middle', tr: 'Ortaya hizala' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['align vertical centers', 'vertical center', 'center objects'],
    tr: ['dikey ortala', 'dikeyde ortala', 'orta çizgiye hizala'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1.6);
  const c = capInset(p);
  return {
    // The line runs behind both objects and stops at their outlines, so that they stay open.
    body: [path(rect(4, 3, 6.8, 18), soft), path(rect(13.2, 7.2, 6.8, 9.6), soft)],
    lines: [`M${round(1.6 + c)} 12H4.8M10 12H14M19.2 12H${round(22.4 - c)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'center vertically', 'align centers', 'middle alignment', 'same center line',
    'align items center', 'line through two boxes', 'vertically centered', 'put on one axis',
    'align objects to middle', 'center the icon with text', 'align layers middle',
    'middle of the row', 'half way up', 'center in the box', 'even up and down',
    'text sits too high', 'make them level', 'one is higher than another',
    'equal space above and below', 'valign middle', 'vertical align', 'skewered boxes',
    'line up the middles', 'center on the y axis', 'align logo with menu', 'table cell middle',
  ],
  tr: [
    'dikey ortalama', 'dikey orta hiza', 'nesneleri ortala', 'yatay eksende hizala',
    'ortadan aynı hizaya getir', 'kutuları ortala', 'yukarıdan aşağı ortala',
    'ortasından çizgi geçen kutular', 'ikonu yazıyla ortala', 'satırın ortasına al',
    'merkezleri hizala', 'seçimi ortala', 'dikeyde tam ortası', 'katmanları ortaya hizala',
    'orta hizalama', 'yazı kutunun ortasında durmuyor', 'biri yukarıda biri aşağıda kaldı',
    'aynı hizada dursunlar', 'üstten alttan eşit boşluk', 'göbeğinden geçen çizgi',
    'ip gibi dizmek', 'tabloda ortaya al', 'ortada hizala', 'y ekseninde ortala', 'middle align',
    'kutunun tam ortasına gelsin', 'boyları farklı ama ortası aynı', 'logoyu menüyle hizala',
    'dikey hizalama',
  ],
};
