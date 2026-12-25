import { capInset, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Pre-order', tr: 'Ön sipariş' },
  topic: 'Orders and delivery',
  sectors: ['shopping'],
  words: {
    en: ['order in advance', 'advance order', 'coming soon order', 'reserve a product'],
    tr: ['önden sipariş', 'ön satış', 'erken sipariş', 'önceden ayırt'],
  },
};

const cube = (p, x, y, s) => {
  const at = (a, b) => [round(x + a * s), round(y + b * s)];
  const g = 0.6 / s;
  const q = noRadius(p);
  return [
    path([at(0, -5), at(4.4, -2.7), at(0, -0.4), at(-4.4, -2.7)], q),
    path([at(-4.6, -1.6), at(-g, 0.8), at(-g, 5.2), at(-4.6, 2.8)], q),
    path([at(4.6, -1.6), at(4.6, 2.8), at(g, 5.2), at(g, 0.8)], q),
  ].join('');
};

/** The calendar of the appointment icon; the package comes on that day. */
export function draw(p) {
  const top = 2 + capInset(p);
  return {
    body: [
      path(
        [
          [2.5, 4],
          [21.5, 4],
          [21.5, 22],
          [2.5, 22],
        ],
        p,
      ),
    ],
    details: ['M2.5 9.4H21.5'],
    cutouts: ['M0 9.4H24'],
    lines: [`M7.5 ${top}V5M16.5 ${top}V5`],
    gap: ['M10.6 9.4V24H24V9.4z'],
    solid: [cube(p, 17.2, 17.4, 0.98)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pre order', 'preorder now', 'order before release', 'coming soon', 'release date',
    'reserve mine', 'advance order', 'ships on a later date', 'be the first to own', 'not out yet',
    'order in advance', 'available from', 'new release', 'launch day delivery', 'calendar and box',
    'ships when released', 'get it on day one', 'pay now get it later', 'before it hits stores',
    'first batch reservation', 'put down a deposit', 'early bird order', 'backorder',
    'preorder bonus', 'upcoming product', 'expected release', 'my preorders', 'game before launch',
  ],
  tr: [
    'ön sipariş', 'ön siparişe açıldı', 'önden sipariş ver', 'çıkmadan sipariş', 'yakında satışta',
    'çıkış tarihi', 'ön satış', 'ilk ben alayım', 'önceden ayırt', 'daha çıkmadı',
    'şu tarihte gönderilecek', 'erken sipariş', 'çıkınca gönderilsin', 'takvim ve kutu',
    'yeni çıkacak ürün', 'lansman siparişi', 'çıkar çıkmaz bende olsun',
    'parasını şimdiden vereyim', 'daha gelmeden ayırtayım', 'kitap çıkmadan al', 'oyun çıkmadan al',
    'preorder', 'ön rezervasyon', 'ön talep topla', 'kapora verip beklemek', 'sıraya yazılmak',
    'ön sipariş indirimi', 'tahmini çıkış günü', 'imzalı ilk baskı', 'bekleyen yeni telefon',
    'ön siparişlerim',
  ],
};
