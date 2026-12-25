import { circle, line, maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Cart', tr: 'Sepet' },
  label: { en: 'Cart', tr: 'Sepetim' },
  hint: { en: 'Opens the cart.', tr: 'Sepeti açar.' },
  topic: 'Cart and product',
  sectors: ['shopping'],
  words: {
    en: ['basket', 'shopping bag', 'shopping cart', 'checkout', 'bag'],
    tr: ['alışveriş çantası', 'alışveriş sepeti', 'sepetim', 'sepete git', 'sepeti görüntüle'],
  },
  aliases: { sfSymbols: ['bag', 'basket'] },
};

export function draw(p, behindSign) {
  return {
    body: [
      path(
        [
          [4.6, 2.6],
          [19.4, 2.6],
          [21, 21.8],
          [3, 21.8],
        ],
        p,
      ),
    ],
    details: [behindSign ? 'M8 6.2V6.4A3.7 3.7 0 0 0 15.4 6.4V6.2' : 'M8 7V7.8A4 4 0 0 0 16 7.8V7'],
  };
}

export const options = { notification: true, notificationGap: 5.7 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  bag: {
    name: { en: 'Cart, bag', tr: 'Sepet, poşet' },
    words: { en: ['shopping bag cutout'], tr: ['alışveriş poşeti', 'sapı içeride çanta'] },
    draw,
  },
  handbag: {
    name: { en: 'Cart, handbag', tr: 'Sepet, çanta' },
    words: { en: ['tote bag'], tr: ['sapı üstte çanta', 'bez çanta'] },
    draw: (p, behindSign) => {
      const half = p.weight / 2;
      const top = behindSign ? 8.2 : 9;
      const handle = { radius: 5 - half };
      return {
        body: [
          path(
            [
              [4.3, top],
              [19.7, top],
              [20.9, 22],
              [3.1, 22],
            ],
            p,
          ),
        ],
        lines: [
          line(
            [
              [7 + half, 9.5],
              [7 + half, 2 + half, handle],
              [17 - half, 2 + half, handle],
              [17 - half, 9.5],
            ],
            p,
          ),
        ],
      };
    },
  },
  wheels: {
    name: { en: 'Cart, wheels', tr: 'Sepet, araba' },
    words: { en: ['trolley', 'shopping cart'], tr: ['alışveriş arabası', 'market arabası'] },
    draw: (p) => ({
      body: [
        path(
          [
            [5.3, 5.4, 0.5],
            [22, 5.4],
            [19.9, 15.6],
            [7.4, 15.6, 0.6],
          ],
          maxRadius(p, 2.6),
        ),
      ],
      lines: [
        line(
          [
            [p.roundCaps ? 2 + p.weight / 2 : 2, 2.4 + p.weight / 2],
            [4.9, 2.4 + p.weight / 2],
            [5.9, 7],
          ],
          maxRadius(p, 1.2),
        ),
      ],
      solid: [circle(9.4, 19.9, 2), circle(17.8, 19.9, 2)],
    }),
    maxWeight: 2.2,
    signCorner: 'top',
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cart', 'shopping bag', 'shopping cart', 'shopping basket', 'trolley', 'view cart', 'my cart',
    'my bag', 'checkout cart', 'items in cart', 'shopping trolley', 'go to basket', 'ready to pay',
    'where are my items', 'things i picked', 'review my order', 'go to till',
    'buggy at the supermarket', 'shopping tote', 'see what i chose', 'finish my order',
    'my selections', 'items to pay for', 'proceed to checkout',
  ],
  tr: [
    'alışveriş torbası', 'sepet', 'basket', 'sepetim', 'alışveriş sepeti', 'alışveriş arabası',
    'market arabası', 'sepete git', 'sepetimi göster', 'aldıklarım', 'pazar arabası',
    'tekerlekli sepet', 'alışveriş çantası', 'sepetteki ürünler', 'ne aldığıma bakayım',
    'alışverişi tamamla', 'satın alacaklarım', 'ödemeye geçmeden bak', 'seçtiklerim nerede',
    'almak için ayırdıklarım', 'içinde ne var göster', 'kasaya git', 'alacaklarımın toplamı',
    'file', 'zembil', 'el arabası', 'market sepeti', 'içi boş mu bakayım', 'ödeme öncesi liste',
    'sipariş vermeden kontrol', 'ne kadar tuttu hepsi', 'seçilen ürünlerin yeri', 'siparişe geç',
  ],
};
