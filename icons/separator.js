import { evenRadius, ground, path, rect } from '#draw';

export const about = {
  name: { en: 'Separator', tr: 'Ayraç' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['divider', 'dividing line', 'horizontal rule', 'section break'],
    tr: ['bölücü çizgi', 'ayırıcı', 'yatay çizgi', 'bölüm arası'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(4, 2, 16, 6.4), evenRadius(p, 1.7)),
      path(rect(4, 15.6, 16, 6.4), evenRadius(p, 1.7)),
    ],
    lines: [ground(p, 2, 22, 12 + p.weight / 2)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'separator', 'line between two boxes', 'add a divider', 'split sections', 'horizontal line',
    'line between items', 'break between blocks', 'separate content', 'insert line', 'menu divider',
    'hr', 'line in the middle', 'keep sections apart', 'list divider', 'spacing between sections',
    'text runs together', 'box line box', 'rule across the page', 'partition', 'room divider',
    'keep these two apart', 'new section starts here', 'splitter', 'hairline', 'page break line',
    'spacer block', 'thematic break',
  ],
  tr: [
    'ayraç çizgisi', 'iki kutu arasında çizgi', 'araya çizgi koy', 'bölümleri ayır',
    'ayırma çizgisi', 'yatay ayraç', 'çizgi ekle', 'içeriği ikiye ayır', 'bloklar arası çizgi',
    'menüde ara çizgi', 'ortadan geçen çizgi', 'liste ayırıcı', 'konu arası',
    'bölümler arası boşluk', 'araya sınır koy', 'yazılar birbirine girmiş',
    'iki bölümün arasına çizgi', 'iki kutunun ortasındaki çizgi', 'araya mesafe koy',
    'paragrafları ayıran çizgi', 'seperatör', 'divayder', 'taksim', 'sınır çizgisi', 'ofis bölmesi',
    'paravan', 'buraya kadar olan kısım', 'menü ayracı', 'içerik bölücü', 'sayfa sonu çizgisi',
  ],
};
