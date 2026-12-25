import { evenRadius, path, rotatePath } from '#draw';

export const about = {
  name: { en: 'Brush', tr: 'Fırça' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['paint brush', 'draw', 'art', 'painting'],
    tr: ['boya fırçası', 'resim yap', 'çizim fırçası', 'sulu boya'],
  },
  aliases: { sfSymbols: ['paintbrush'] },
};

export function draw(p) {
  return {
    body: [
      rotatePath(
        path(
          [
            [10, -0.4],
            [14, -0.4],
            [15, 12.2, 0],
            [9, 12.2, 0],
          ],
          evenRadius(p, 1.4),
        ),
        45,
      ),
    ],
    solid: [
      rotatePath('M8.6 13.6L15.4 13.6C17 18.4 13.6 19.6 12 24.4C10.4 19.6 7 18.4 8.6 13.6z', 45),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'brush', 'paintbrush', 'paint', 'draw', 'art', 'painting', 'theme', 'customize look',
    'brush tool', 'format painter', 'artist', 'decorate', 'stick with bristles', 'dip it in paint',
    'want to paint something', 'watercolor', 'acrylic', 'oil painting', 'stroke', 'bristles',
    'art class', 'paint and sip', 'change the look', 'brush size slider',
  ],
  tr: [
    'fırça', 'boya fırçası', 'resim fırçası', 'boya', 'çizim', 'resim yapmak', 'sanat',
    'tema rengi', 'görünümü özelleştir', 'boyama aracı', 'ressam', 'biçim boyacısı', 'stil ver',
    'badana', 'renklendir', 'duvarı boyayacağım', 'elim resme yatkın', 'ucu kıllı sapı ince',
    'boyaya batırılan', 'samur fırça', 'tuval boyamak', 'guaj boya', 'yağlı boya', 'akrilik',
    'resim kursu', 'atölye çalışması', 'tasarımı değiştir', 'fırça darbesi', 'fırça kalınlığı',
    'boyacı aranıyor',
  ],
};
