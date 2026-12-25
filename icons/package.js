import { path, round } from '#draw';

export const about = {
  name: { en: 'Package', tr: 'Paket' },
  label: { en: 'Orders', tr: 'Siparişlerim' },
  hint: { en: 'The parcel, or the order itself.', tr: 'Ürün kutusu ya da siparişin kendisi.' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['box', 'parcel', 'products', 'order', 'orders'],
    tr: ['ek paketler', 'koli', 'kutu', 'sipariş', 'siparişlerim', 'ürün'],
  },
  aliases: { sfSymbols: ['shippingbox', 'cube.box'] },
};

export function draw(p, behindSign) {
  // With a sign the box gets smaller toward the other corner, so that three of its edges stay whole.
  const [x, scale] = behindSign ? [10.6, 0.9] : [12, 1];
  const lid = behindSign && p.weight > 2.4 ? 9 : 9.8;
  const at = (dx, dy) => [round(x + dx * scale), round(1.8 + dy * scale)];
  const to = (dx, dy) => at(dx, dy).join(' ');
  const corners = [at(0, 0), at(9, 4.8), at(9, 15.6), at(0, 20.4), at(-9, 15.6), at(-9, 4.8)];
  return {
    body: [
      path(
        corners.map((point) => [...point, 0.6]),
        p,
      ),
    ],
    details: [
      `M${to(-8.6, 5.2)}L${to(0, lid)}L${to(8.6, 5.2)}M${to(0, lid)}V${to(0, 19.8).split(' ')[1]}`,
    ],
    cutouts: [`M${to(-10, 4.4)}L${to(0, lid)}L${to(10, 4.4)}M${to(0, lid)}V24`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [ 'cube shape',
    'package', 'box', 'parcel', 'carton', 'product', 'my order', 'packaging', 'shipment',
    'container', 'cardboard box', 'my orders', 'bundle', 'what i bought', 'moving house',
    'taped up cardboard', 'unboxing', 'goods', 'crate', 'what is inside', 'cube', 'stock items',
    'inventory', 'purchases', 'things i ordered',
  ],
  tr: [
    'paket', 'koli', 'kutu', 'karton kutu', 'ürün kutusu', 'siparişim', 'ürün', 'ambalaj',
    'kargo kutusu', 'siparişlerim', 'gönderi', 'ek paketler', 'bantlı koli', 'üç boyutlu kutu',
    'alışverişim', 'içinden ne çıkacak', 'taşınma kolisi', 'mukavva', 'kapıya gelen', 'sandık',
    'kutuyu aç', 'ürünler', 'elinize ulaşacak olan', 'bantla kapatılmış', 'küp', 'kolileme',
    'stoktaki mal', 'ambar', 'depo malları', 'kaç parça geldi',
  ],
};
