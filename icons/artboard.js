import { evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Artboard', tr: 'Çalışma alanı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['canvas', 'work area', 'art board', 'trim marks'],
    tr: ['çalışma yüzeyi', 'tuval', 'çizim alanı', 'artboard'],
  },
};

export function draw(p) {
  const a = round(2 + p.weight / 2);
  const b = round(24 - a);
  const corner = (x, y, dx, dy) =>
    line(
      [
        [x, round(y + dy * 3)],
        [x, y],
        [round(x + dx * 3), y],
      ],
      evenRadius(p, 1),
    );
  return {
    // The board between its four trim marks.
    body: [path(rect(6.6, 5.8, 10.8, 12.4), evenRadius(p, 1.2))],
    lines: [corner(a, a, 1, 1), corner(b, a, -1, 1), corner(b, b, -1, -1), corner(a, b, 1, -1)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'new artboard', 'add an artboard', 'artboard size', 'drawing area', 'design canvas',
    'crop marks', 'page with corner marks', 'board size', 'canvas size', 'artboard tool',
    'resize the canvas', 'export artboard', 'printable area', 'set up the page', 'blank board',
    'where do i start drawing', 'blank sheet for design', 'lines sticking out at corners',
    'illustrator page', 'bleed area', 'pasteboard', 'set poster size', 'a4 page setup',
    'multiple pages in one file', 'my design page', 'new design file',
  ],
  tr: [
    'yeni çalışma alanı', 'çalışma alanı ekle', 'çalışma yüzeyi boyutu', 'tuval boyutu',
    'tuvali büyüt', 'tasarım tuvali', 'kesim işaretleri', 'kesim payı', 'köşe işaretli sayfa',
    'çizim sayfası', 'boş tuval', 'baskı alanı', 'çalışma alanını dışa aktar',
    'sayfa boyutunu ayarla', 'tasarım yüzeyi', 'tasarıma nereden başlayacağım',
    'boş sayfa aç çizeyim', 'çizim kâğıdı', 'dört köşesinde çizgi olan sayfa',
    'köşelerinden çizgi taşan kare', 'illustrator sayfası', 'artbord', 'sahne alanı',
    'a4 sayfa kur', 'gönderi boyutunda sayfa aç', 'afiş ölçüsü ayarla', 'taşma payı',
    'montaj masası', 'birden çok sayfa çiz',
  ],
};
