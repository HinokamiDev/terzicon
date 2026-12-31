import { capInset, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Text wrap', tr: 'Metni kaydır' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['word wrap', 'wrap text', 'line wrap'],
    tr: ['satır kaydırma', 'metin kaydırma', 'alt satıra geç'],
  },
};

export function draw(p) {
  const a = round(2.6 + capInset(p));
  return {
    lines: [
      `M${a} 3.8H${round(21.4 - capInset(p))}`,
      `M${a} 10.6H17.2A3.5 3.5 0 0 1 17.2 17.6H12.8`,
      line(
        [
          [15.6, 14.4],
          [12.4, 17.6],
          [15.6, 20.8],
        ],
        noRadius(p),
      ),
      `M${a} 17.6H${round(8.2 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wrap lines', 'break the line', 'text runs off', 'long lines', 'next line', 'line break',
    'continue on next line', 'wrap the words', 'soft wrap', 'wrap in cell', 'fit text in cell',
    'text is cut off', 'no horizontal scroll', 'text overflow', 'move to new line',
    'code editor wrap', 'multi line text', 'arrow turning back', 'text does not fit',
    'break long lines', 'lines with bent arrow', 'overflow text', 'fit text to width', 'fold line',
    'carry to next line',
  ],
  tr: [
    'satırı böl', 'uzun satır', 'alt satırdan devam', 'yazı dışarı taşıyor', 'hücreye sığdır',
    'yazı kesiliyor', 'satır sonu', 'satır atla', 'kelimeyi alta indir', 'çok satırlı metin',
    'yazı sığmıyor', 'satıra sığdır', 'yeni satır', 'metin taşması', 'hücrede kaydır',
    'aşağı satıra insin', 'alta dönen ok', 'satır sığmıyor', 'yazı taşıyor', 'uzun satırı böl',
    'satırı katla', 'yazıyı alta indir', 'otomatik alt satır', 'kıvrılan ok çizgiler',
    'kelime kaydır', 'ekrana sığdır',
  ],
};
