import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Shapes', tr: 'Şekiller' },
  topic: 'School and science',
  sectors: ['software', 'education', 'baby'],
  words: {
    en: ['shape', 'basic shapes', 'geometric shapes', 'geometry'],
    tr: ['geometrik şekiller', 'temel şekiller', 'geometri'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1.1);
  const r = soft.radius;
  return {
    body: [
      path(
        [
          [12, 1.8 - r],
          [17.9 + r * 0.6, 11.4],
          [6.1 - r * 0.6, 11.4],
        ],
        soft,
      ),
      path(rect(2.2, 13.2, 8.6, 8.6), evenRadius(p, 1.8)),
      circle(17.4, 17.4, 4.6),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shape', 'any shape', 'triangle square circle', 'insert shape', 'add a shape', 'shape library',
    'shape tools', 'figures', 'learn shapes', 'shape sorter', 'forms', 'design elements',
    'drawing objects', 'all shapes', 'shapes for kids', 'preschool shapes', 'simple figures',
    'vector shapes', 'stickers and shapes', 'geometry lesson', 'circle square triangle',
    'kindergarten activity', 'shape sorter toy', 'what shape is this', 'word insert shape',
    'primitives', 'polygon tools', 'geometric pattern', 'pick a shape', 'elementary math shapes',
    'combine shapes', 'cookie cutter forms',
  ],
  tr: [
    'üçgen kare daire', 'şekil ekle', 'şekil kütüphanesi', 'şekil araçları',
    'şekilleri öğreniyorum', 'figürler', 'çizim öğeleri', 'tasarım öğeleri', 'hazır şekiller',
    'bütün şekiller', 'çocuklar için şekiller', 'okul öncesi şekiller', 'geometri dersi',
    'basit şekiller', 'şekil eşleştirme', 'biçimler', 'şekil çiz', 'öğeler', 'yuvarlak kare üçgen',
    'bul tak', 'şekilli oyuncak', 'anaokulu etkinliği', 'biçim ekle', 'word şekil ekle',
    'hangi şekil bu', 'geometrik desen', 'temel formlar', 'vektör şekiller',
    'çizim için hazır biçimler', 'logoyu basit şekillerden kur', 'şekil birleştirme', 'şekil seç',
  ],
};
