import { evenRadius, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Return', tr: 'İade' },
  label: { en: 'Returns', tr: 'İade' },
  hint: { en: 'The product goes back to the seller.', tr: 'Ürün satıcıya geri dönüyor.' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['refund', 'exchange', 'send back', 'refund policy', 'return policy', 'returns'],
    tr: [
      'geri gönder',
      'değişim',
      'ücretsiz iade',
      'para iadesi',
      'iadelerim',
      'iade ve değişim',
      'iade koşulları',
      'kolay değişim',
      'değişim hakkı',
    ],
  },
  aliases: { sfSymbols: ['arrow.uturn.backward.square'] },
};

export function draw(p) {
  const arrow = 'M10.7 12L7.2 15.5l3.5 3.5M7.6 15.5H17';
  return {
    body: [
      path(
        [
          [3, 9.2, 0],
          [5, 3],
          [19, 3],
          [21, 9.2, 0],
          [21, 22],
          [3, 22],
        ],
        p,
      ),
    ],
    details: ['M2 9.2H22', arrow],
    cutouts: ['M0 9.2H24', arrow],
  };
}

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  box: {
    name: { en: 'Return, box', tr: 'İade, kutu' },
    words: { en: [], tr: ['iade kutusu', 'return box'] },
    draw,
  },
  loop: {
    accent: 'rest',
    name: { en: 'Return, loop', tr: 'İade, dönen kutu' },
    words: { en: ['returns cycle'], tr: ['çevresinde ok dönen kutu'] },
    maxWeight: 2.1,
    draw: (p) => ({
      body: [path(rect(8, 8.2, 8, 7.6), evenRadius(p, 1.2))],
      lines: [
        'M4.1 9.4A8.5 8.5 0 1 1 3.8 14.4',
        line(
          [
            [3.5, 4],
            [3.7, 9.6],
            [9.2, 9.4],
          ],
          noRadius(p),
        ),
      ],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'return', 'refund', 'return item', 'send back', 'exchange', 'free returns', 'returns policy',
    'money back', 'return parcel', 'swap item', 'my returns', 'rma', 'return request',
    'changed my mind', 'wrong size', 'arrived damaged', 'dont want it anymore', 'wrong item sent',
    'get my money back', 'faulty product', 'take it back', 'not what i ordered', 'easy returns',
    'replace this', 'cooling off period', 'return shipping', 'truck return', 'return pickup',
    'reverse logistics', 'return delivery', 'return truck', 'refund shipment', 'ship back',
    'return tracking', 'courier pickup',
  ],
  tr: [
    'iade', 'iade et', 'geri gönder', 'geri ver', 'değişim', 'ürün iadesi', 'para iadesi',
    'ücretsiz iade', 'iade koşulları', 'iadelerim', 'paramı geri istiyorum',
    'beğenmedim geri yollayacağım', 'bedeni olmadı değiştirmek istiyorum', 'iade talebi',
    'geri dönen kutu', 'bozuk geldi', 'almaktan vazgeçtim', 'yanlış ürün gelmiş', 'küçük geldi',
    'geri almıyor musunuz', 'cayma hakkı', 'on dört gün içinde ver', 'başka renkle değiştir',
    'istemiyorum geri alın', 'paramı ne zaman yatırırsınız', 'kusurlu ürün', 'koşulsuz geri alım',
    'geri yolluyorum', 'defolu çıktı', 'kolayca geri ver', 'ürünü satıcıya yolla', 'iade kargosu',
    'geri gönderim', 'ürünü geri yolla', 'iade kamyonu', 'kargoyla iade', 'iade teslim alma',
    'kurye gelip alsın', 'geri dönen kamyon', 'iade takibi', 'paketi geri gönder', 'satıcıya geri',
    'geri oklu kamyon', 'iade süreci', 'değişim kargosu',
  ],
};
