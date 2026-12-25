export const about = {
  name: { en: 'Delivered', tr: 'Teslim edildi' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['order completed'],
    tr: ['sipariş teslim edildi', 'tamamlanan sipariş', 'kargo ulaştı'],
  },
  aliases: { lucide: ['package-check'] },
};

export const mark = { base: 'package', sign: 'check' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'delivered', 'order completed', 'package received', 'delivery complete', 'parcel arrived',
    'box with checkmark', 'successfully delivered', 'order received', 'completed orders',
    'it arrived', 'delivery confirmed', 'package checked', 'finally here', 'left at the door',
    'signed for', 'handed to neighbor', 'got my parcel', 'its here', 'reached the customer',
    'mark as received', 'arrived safely', 'fulfilled order', 'dropped off', 'proof of delivery',
  ],
  tr: [
    'teslim edildi', 'sipariş teslim edildi', 'kargo ulaştı', 'tamamlanan sipariş', 'paket geldi',
    'teslimat tamamlandı', 'elime ulaştı', 'tikli paket', 'tikli koli', 'teslim aldım',
    'siparişim geldi', 'başarılı teslimat', 'kapıya bırakıldı', 'tamamlanan siparişlerim',
    'kutum elimde', 'sonunda geldi', 'komşuya bırakılmış', 'imza karşılığı verildi',
    'alıcıya ulaştı', 'kargocu getirdi', 'teslim fişi', 'aldım teşekkürler', 'sorunsuz ulaştı',
    'kapıma geldi', 'kargom bana geldi', 'sipariş bitti', 'eksiksiz geldi', 'ürün stokta',
    'sağlam çıktı', 'teslim alındı olarak işaretle',
  ],
};
