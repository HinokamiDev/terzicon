import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Swap', tr: 'Değiştir' },
  hint: { en: 'The product is swapped for another one.', tr: 'Ürün başka bir ürünle değişiyor.' },
  topic: 'Orders and delivery',
  sectors: ['shopping'],
  words: { en: ['switch', 'transfer'], tr: ['yer değiştir', 'takas et', 'dönüştür'] },
  aliases: { sfSymbols: ['arrow.left.arrow.right'], lucide: ['arrow-left-right'] },
};

export function draw(p) {
  const a = p.roundCaps ? 2.4 + p.weight / 2 : 2.4;
  return {
    lines: [
      `M${a} 8H20`,
      line(
        [
          [16, 3.7],
          [20.4, 8],
          [16, 12.3],
        ],
        noRadius(p),
      ),
      `M${24 - a} 16H4`,
      line(
        [
          [8, 11.7],
          [3.6, 16],
          [8, 20.3],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  arrows: {
    name: { en: 'Swap, arrows', tr: 'Değiştir, ok' },
    words: { en: ['swap arrows'], tr: ['karşılıklı ok'] },
    draw,
  },
  store: {
    name: { en: 'Swap, store', tr: 'Değiştir, mağaza' },
    words: { en: ['exchange in store'], tr: ['mağazada değişim', 'mağazadan değiştir'] },
    mark: { base: 'store', sign: 'swap' },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'swap', 'exchange', 'switch', 'replace', 'swap product', 'interchange', 'two arrows',
    'change item', 'exchange product', 'swap places', 'convert', 'switch over',
    'too small need bigger', 'wrong size', 'different color please', 'trade this for that',
    'send me another one', 'reverse order', 'flip', 'left and right arrows', 'size change',
    'transfer between', 'substitute', 'barter', 'find and replace', 'swap out', 'replacement',
    'trade', 'put in place of',
  ],
  tr: [
    'değiştir', 'değişim', 'ürün değişimi', 'yer değiştir', 'takas et', 'karşılıklı oklar',
    'başkasıyla değiştir', 'beden değiştir', 'ürünü değiştirmek istiyorum', 'yenisiyle değiştir',
    'dönüştür', 'sırayı takasla', 'ters çevir', 'ikili ok', 'küçük geldi',
    'büyük geldi büyüğünü istiyorum', 'bedeni uymadı', 'rengini beğenmedim başka renk',
    'bunu verip onu alayım', 'trampa', 'becayiş', 'iade değil başkası gelsin', 'yerlerini değiş',
    'al ver', 'biri gider biri gelir', 'sağa ve sola ok', 'bir üst modele geç', 'tebdil',
    'farklı ürün gönderin', 'para birimi çevir', 'yerine koy', 'bul ve değiştir', 'takas',
    'değiş tokuş', 'ürünü değiştir', 'eskisini yenile', 'değişim yap', 'birini diğerine çevir',
    'değiştirmek istiyorum', 'ikame', 'yerini al',
  ],
};
