import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Chevron right', tr: 'Sağ ok ucu' },
  label: { en: 'Next', tr: 'Sonraki' },
  hint: {
    en: 'Opens a row or slides to the next one.',
    tr: 'Satır açılıyor ya da sıradakine kayıyor.',
  },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: [
      'chevron',
      'next',
      'right',
      'view all',
      'see all',
      'show more',
      'read more',
      'discover more',
      'next slide',
    ],
    tr: [
      'sonraki',
      'sağ ok',
      'sağa kaydır',
      'sonraki slayt',
      'tümünü gör',
      'daha fazla bilgi',
      'devamını oku',
      'detaylı bilgi',
    ],
  },
  aliases: { sfSymbols: ['chevron.right', 'chevron.forward'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [9, 6],
          [15, 12],
          [9, 18],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { mirrorInRtl: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'arrow right', 'right arrow', 'chevron right', 'next', 'right', 'caret right', 'next slide',
    'next page', 'scroll right', 'swipe right', 'point right', 'greater than sign',
    'see the next one', 'next photo', 'right angle bracket', 'move right', 'following item',
    'rightward', 'carousel next', 'one to the right', 'open submenu', 'next picture please',
    'turn the page', 'small tick pointing right',
  ],
  tr: [
    'sağ ok', 'sağa ok', 'sağ', 'sonraki', 'sağa kaydır', 'sağa bakan ok', 'sonraki sayfa',
    'sonrakine geç', 'sağ yön', 'sağ tarafı göster', 'sağ köşeli ok', 'büyüktür işareti',
    'diğer görsele geç', 'sağa git', 'sıradaki', 'öbür fotoğrafa bak', 'bir sonraki resim',
    'bundan sonrası', 'sağdakini göster', 'devamına bak', 'ilerideki', 'karuseli ilerlet',
    'sağa çevir', 'ötekine geç', 'sıradaki ürün', 'sonraki fotoğraf', 'kısa köşeli sağ işaret',
    'alt menüye gir', 'sağa doğru uç', 'sağdaki resim', 'satırın sonundaki ok',
  ],
};
