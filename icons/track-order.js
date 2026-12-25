import { mapPin } from '#draw';
import { draw as drawDelivery } from './delivery.js';

export const about = {
  name: { en: 'Track order', tr: 'Sipariş takibi' },
  hint: { en: 'Looking up where the order is.', tr: 'Siparişin nerede olduğuna bakılıyor.' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['order tracking', 'track package', 'where is my order'],
    tr: ['kargom nerede', 'sipariş sorgula', 'kargo takip', 'takip et'],
  },
  aliases: { lucide: ['package-search'] },
};

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  box: {
    name: { en: 'Track order, box', tr: 'Sipariş takibi, kutu' },
    words: { en: ['package search'], tr: ['kutu ve büyüteç'] },
    mark: { base: 'package', sign: 'search' },
  },
  truck: {
    name: { en: 'Track order, truck', tr: 'Sipariş takibi, kamyon' },
    words: { en: ['truck with pin'], tr: ['konumlu kamyon'] },
    draw: (p) => {
      const k = drawDelivery(p);
      return {
        ...k,
        dots: [p.weight >= 1.8 ? mapPin(7.5, 12.6, 0.3) : mapPin(7.5, 13.2, 0.36)],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: ['package lost', 'my order did not arrive', 'not delivered yet', 'track', 'track my parcel', 'lost parcel', 
    'track order', 'order tracking', 'where is my order', 'track package', 'shipment tracking',
    'tracking number', 'order status', 'track delivery', 'track parcel', 'when will it arrive',
    'follow my order', 'delivery status', 'still hasnt come', 'where did it go',
    'is it coming today', 'how far is the courier', 'find my parcel', 'locate my shipment',
    'check my order', 'parcel history', 'delivery progress', 'stops away', 'follow the package',
    'waybill lookup',
  ],
  tr: ['ürün elime ulaşmadı', 'paketim gelmedi', 'kargom gelmedi', 'paketim kayboldu', 'kargom kayboldu', 'kargom hâlâ yolda mı', 
    'sipariş takibi', 'kargom nerede', 'siparişim nerede', 'kargo takip', 'sipariş sorgula',
    'takip et', 'paketim nerede kaldı', 'gönderi takibi', 'sipariş durumu', 'kargo sorgulama',
    'takip numarası', 'ne zaman gelecek', 'siparişimi izle', 'kargo nerede kaldı', 'hala gelmedi',
    'nerede kaldı bu', 'kurye nerede', 'kaç durak kaldı', 'gelmeyen siparişim', 'bugün gelir mi',
    'kargo hareketleri', 'gönderimi bul', 'aldığım şey nerede', 'anlık kurye izleme',
    'siparişimi sorgulamak istiyorum', 'kargo numaram var', 'paket şu an hangi şehirde',
    'barkod numarasıyla bak', 'kargo aşamaları', 'siparişinizi izleyin',
  ],
};
