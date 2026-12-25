import { capInset, circle, evenRadius, path, rect, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Auction', tr: 'Açık artırma' },
  topic: 'Price and offers',
  sectors: ['shopping', 'finance'],
  words: {
    en: ['bidding', 'bid', 'sale by auction', 'gavel and price tag'],
    tr: ['müzayede', 'mezat', 'ihale', 'teklif ver', 'pey'],
  },
};

/** The gavel of the law icon comes down on a price tag. */
export function draw(p) {
  return {
    body: [rotatePath(path(rect(7.2, 1.7, 9.6, 6.4), evenRadius(p, 1.3)), -45)],
    lines: [rotatePath(`M12 8L12 ${round(25.2 - capInset(p))}`, -45)],
    solid: [
      path(
        [
          [2, 13.6],
          [6.6, 13.6, 0.5],
          [10.8, 17.8, 0.5],
          [6.6, 22, 0.5],
          [2, 17.4, 0.5],
        ],
        evenRadius(p, 1.3),
      ) + circle(4.9, 16.5, 1.15),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'auction', 'place a bid', 'bid now', 'highest bid', 'going once going twice', 'auction house',
    'online auction', 'sold to the highest bidder', 'starting price', 'outbid', 'make an offer',
    'live auction', 'art auction', 'car auction', 'bidding ends soon', 'my bids', 'reserve price',
    'gavel with price', 'i got outbid', 'raise my bid', 'auctioneer', 'whoever pays most gets it',
    'hammer price', 'lot number', 'estate sale', 'silent auction', 'consign an item',
    'upcoming auctions', 'bidding war',
  ],
  tr: [
    'açık artırma', 'müzayede', 'mezat', 'teklif ver', 'en yüksek teklif', 'pey sür',
    'satıyorum sattım', 'müzayede evi', 'online mezat', 'artırmaya katıl', 'başlangıç fiyatı',
    'tekliflerim', 'antika mezatı', 'araç ihalesi', 'icradan satılık', 'canlı müzayede',
    'tokmak ve etiket', 'kim daha çok verecek', 'arttıran var mı', 'haraç mezat satış',
    'son teklif benim olsun', 'fiyatı ben yükselteyim', 'teklifim geçildi', 'en çok verene satılır',
    'açık arttırma', 'çekiç vuruldu satıldı', 'tellal', 'müzayedeye eser ver', 'pey akçesi',
    'mezatçı', 'müzayede takvimi', 'süre dolmadan fiyat ver', 'lot numarası',
  ],
};
