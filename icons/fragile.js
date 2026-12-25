import { ground } from '#draw';

export const about = {
  name: { en: 'Fragile', tr: 'Kırılacak eşya' },
  topic: 'Orders and delivery',
  sectors: ['home', 'logistics'],
  words: {
    en: ['breakable', 'handle with care', 'broken glass'],
    tr: ['kırılır', 'dikkat cam', 'kırık bardak', 'hassas ürün'],
  },
};

export function draw(p) {
  return {
    body: ['M5.8 2H18.2C18.8 9 16.6 14 12 14S5.2 9 5.8 2z'],
    lines: ['M12 14V21', ground(p, 6.6, 17.4)],
    details: ['M13.6 2L10.4 5.4L13.4 7.6L11.4 10.8'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fragile item', 'fragile label', 'handle gently', 'do not drop', 'glass inside', 'delicate',
    'cracked wine glass', 'may break', 'easily broken', 'do not crush', 'do not throw',
    'careful packaging', 'protective wrapping', 'warning on box', 'sensitive parcel',
    'breakage risk', 'shatter', 'please be careful', 'fragile sticker', 'this might crack',
    'breakables',
  ],
  tr: [
    'kırılacak eşya', 'dikkatli taşıyın', 'cam eşya uyarısı', 'atmayın kırılır', 'hassas paket',
    'özenli paketleme', 'çatlak kadeh', 'kırık kadeh işareti', 'koli üstündeki cam işareti',
    'nazik davranın', 'üstüne ağır koymayın', 'düşürmeyin', 'ezmeyin', 'sarsmayın', 'kırılabilir',
    'narin ürün', 'içinde cam var', 'camdan yapılmış dikkat', 'patlayabilir çatlayabilir',
    'taşırken kırılmasın', 'balonlu naylonla sarın', 'korumalı gönderi', 'koli uyarısı',
    'kargo uyarı etiketi', 'porselen dikkat',
  ],
};
