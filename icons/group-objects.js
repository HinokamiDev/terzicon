import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Group objects', tr: 'Grupla' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['group selection', 'group layers', 'group items'],
    tr: ['nesneleri grupla', 'seçimi grupla', 'katmanları grupla'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 0.8);
  return {
    // Two shapes inside one selection with a handle on each corner.
    solid: [
      ...[2, 17.8].flatMap((x) => [2, 17.8].map((y) => path(rect(x, y, 4.2, 4.2), soft))),
      path(rect(7.4, 7.4, 4.8, 4.8), soft),
      circle(14.3, 14.3, 2.5),
    ],
    fineLines: ['M6 4.1H18M6 19.9H18M4.1 6V18M19.9 6V18'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'group shapes', 'put together', 'keep them together', 'make a group', 'combine into group',
    'select and group', 'move together', 'selection with handles', 'two shapes in a box', 'ungroup',
    'bundle objects', 'treat as one object', 'join the layers', 'select both', 'tie together',
    'ctrl g', 'move them all at once', 'shapes keep drifting apart', 'glue shapes together',
    'cluster', 'lump together', 'bounding box around shapes', 'lock together', 'make it one piece',
    'grouping in powerpoint', 'batch selection', 'combine objects',
  ],
  tr: [
    'grup yap', 'grup oluştur', 'gruplandır', 'şekilleri grupla', 'birlikte hareket etsin',
    'bir arada tut', 'nesneleri birleştir', 'seçilenleri grupla', 'grubu çöz',
    'tutamaklı seçim kutusu', 'iki şekli birlikte seç', 'katman grubu', 'hepsini bir araya al',
    'ayrılmasınlar', 'ayrı ayrı taşımak zor', 'hepsi beraber oynasın', 'kontrol g', 'tek parça yap',
    'powerpointte şekilleri grupla', 'dağılmasınlar', 'bir pakette topla', 'toplu seçim',
    'çerçeveye al hepsini', 'şekiller kayıyor', 'öbek yap', 'demet yap', 'kümele',
    'logoyla yazıyı bağla', 'noktalı çerçeve içinde iki şekil',
  ],
};
