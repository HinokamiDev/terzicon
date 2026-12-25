export const about = {
  name: { en: 'Order canceled', tr: 'Sipariş iptali' },
  label: { en: 'Cancel order', tr: 'Sipariş iptali' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['canceled order', 'order cancelled', 'cancel order', 'delivery failed'],
    tr: ['siparişi iptal et', 'iptal edilen sipariş', 'teslim edilemedi'],
  },
  aliases: { lucide: ['package-x'] },
};

export const mark = { base: 'package', sign: 'cross' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cancel order', 'order cancelled', 'delivery failed', 'cancelled orders', 'box with x',
    'cancel my order', 'undeliverable', 'order canceled', 'cancel shipment', 'failed delivery',
    'order rejected', 'cancellation request', 'changed my mind about order', 'ordered by mistake',
    'stop my order', 'dont send it', 'nobody was home', 'refused parcel', 'returned to sender',
    'seller cancelled', 'call off delivery', 'not coming', 'couldnt be delivered',
    'parcel with cross',
  ],
  tr: [
    'sipariş iptali', 'siparişi iptal et', 'iptal edilen sipariş', 'teslim edilemedi',
    'vazgeçtim siparişten', 'çarpılı paket', 'çarpılı koli', 'teslimat başarısız',
    'iptal edilen siparişlerim', 'siparişimi istemiyorum', 'gönderim iptal', 'kargo iptali',
    'sipariş reddedildi', 'iptal talebi', 'almaktan vazgeçtim', 'yanlış sipariş verdim',
    'paketi geri çevir', 'kargoyu kabul etmiyorum', 'gönderilmesin', 'siparişimi durdurun',
    'evde yoktum geri gitmiş', 'adres bulunamadı iade', 'satıcı iptal etti',
    'stok bitti iptal oldu', 'göndermeyin artık', 'fikrimi değiştirdim siparişte', 'ulaştırılamadı',
    'kutu üstünde çarpı', 'gelmeyecek sipariş', 'kargoya vermeyin',
  ],
};
