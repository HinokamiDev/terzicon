import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Pallet', tr: 'Palet' },
  topic: 'Vans and cargo',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['stacked boxes', 'bulk order', 'wholesale', 'stock'],
    tr: ['istifli kutular', 'toplu sipariş', 'toptan', 'stok', 'koli yığını'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(7.4, 2, 9.2, 7), evenRadius(p, 1)),
      path(rect(2.8, 9.8, 9, 7), evenRadius(p, 1)),
      path(rect(12.2, 9.8, 9, 7), evenRadius(p, 1)),
    ],
    lines: [`M${round(2 + capInset(p))} 18.8H${round(22 - capInset(p))}`],
    solid: [2.6, 10.4, 18.2].map((x) => path(rect(x, 18.8, 3.2, 3.2), evenRadius(p, 0.5))),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pallet', 'wooden pallet', 'skid', 'palletized goods', 'stack of cartons', 'forklift load',
    'boxes on wooden base', 'warehouse', 'warehousing', 'inventory', 'buy in bulk', 'bulk buying',
    'wholesaler', 'trade orders', 'by the pallet', 'large quantity', 'minimum order',
    'goods storage', 'stacked goods', 'distribution', 'ready to load',
  ],
  tr: [
    'palet', 'ahşap palet', 'yük paleti', 'euro palet', 'paletli yük', 'forkliftle taşınan',
    'üst üste koliler', 'tahta altlıkta kutular', 'istif', 'istiflenmiş mallar', 'toplu alım',
    'toptan satış', 'palet bazında sipariş', 'koli adedi çok', 'depo malı', 'depolama', 'ambar',
    'antrepo', 'mal sevkiyatı', 'toptancı fiyatı', 'yüklü miktarda', 'bayiler için',
    'kurumsal alım', 'minimum sipariş miktarı', 'depoda ne kadar var', 'yükleme hazır',
  ],
};
