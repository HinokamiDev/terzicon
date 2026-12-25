import { evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Copy', tr: 'Kopyala' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['duplicate'], tr: ['kodu kopyala', 'bağlantıyı kopyala'] },
  aliases: { sfSymbols: ['doc.on.doc', 'document.on.document', 'square.on.square'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(8, 8, 14, 14), p)],
    lines: [
      line(
        [
          [5.4, 16 - half],
          [2 + half, 16 - half],
          [2 + half, 2 + half],
          [16 - half, 2 + half],
          [16 - half, 5.4],
        ],
        p,
      ),
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  outline: {
    name: { en: 'Copy, outline', tr: 'Kopyala, çerçeve' },
    words: { en: ['copy outline'], tr: ['iki çerçeve'] },
    draw,
  },
  filled: {
    name: { en: 'Copy, filled', tr: 'Kopyala, dolu' },
    words: { en: ['copy solid'], tr: ['dolu iki kâğıt'] },
    draw: (p) => ({
      solid: [
        path(rect(8, 8, 14, 14), p),
        path(
          [
            [2, 2],
            [16, 2],
            [16, 6.1, 0.3],
            [6.1, 6.1, 0.5],
            [6.1, 16, 0.3],
            [2, 16],
          ],
          evenRadius(p, 2.2),
        ),
      ],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'copy', 'duplicate', 'clone', 'copy link', 'copy code', 'copy to clipboard', 'replicate',
    'two squares', 'make a copy', 'copy text', 'copy paste', 'copy address', 'dont want to retype',
    'paste it somewhere else', 'same again', 'one more like this', 'grab the link', 'copied',
    'photocopy', 'get the promo code', 'twin', 'two overlapping pages', 'take this code',
    'repeat this item',
  ],
  tr: [
    'kopyala', 'çoğalt', 'kopya', 'kopyasını al', 'bağlantıyı kopyala', 'kodu kopyala', 'panoya al',
    'üst üste iki kare', 'aynısından bir tane daha', 'linki al', 'kopyalama', 'klonla',
    'metni kopyala', 'indirim kodunu al', 'yazıyı tek tek yazmayayım', 'başka yere yapıştıracağım',
    'iban numarasını al', 'adresi al yapıştır', 'suret', 'nüsha', 'bir tane daha oluştur',
    'aynısını yap', 'ikizini yap', 'fotokopi', 'mükerrer', 'tıpkısı', 'üst üste iki kağıt',
    'bu kodu kullan', 'kupon kodunu al', 'linki arkadaşıma atacağım',
  ],
};
