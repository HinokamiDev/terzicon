export const about = {
  name: { en: 'Address selected', tr: 'Adres seçildi' },
  topic: 'Stores and places',
  sectors: ['core'],
  words: {
    en: ['verified address'],
    tr: ['teslimat adresi seçildi', 'adres onaylandı', 'doğrulanmış adres'],
  },
  aliases: { lucide: ['map-pin-check'] },
};

export const mark = { base: 'location', sign: 'check' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'address selected', 'verified address', 'location confirmed', 'address confirmed',
    'selected location', 'pin with checkmark', 'delivery location set', 'deliver here',
    'address saved', 'correct address', 'location verified', 'chosen address',
    'yes this is the place', 'use this address', 'you have arrived', 'we deliver to you',
    'default address', 'address found', 'area covered', 'marker with tick', 'right place',
    'checked in', 'place set', 'spot confirmed',
  ],
  tr: [
    'adres seçildi', 'teslimat adresi seçildi', 'adres onaylandı', 'doğrulanmış adres',
    'seçili konum', 'onaylı konum', 'adres doğru', 'tikli konum iğnesi', 'konum doğrulandı',
    'buraya teslim edilecek', 'adres kaydedildi', 'yer seçildi', 'doğru adres', 'seçtiğim adres',
    'evet burası', 'evim doğru işaretlenmiş', 'bu adrese gelsin', 'varış noktasına ulaşıldı',
    'teslimat bölgesindesiniz', 'buraya hizmet var', 'haritadaki yerim tamam',
    'adresiniz kayıt altında', 'geldim buradayım', 'varsayılan adres', 'adresim bulundu',
    'konumunuz alındı', 'tikli yer işareti', 'hedefe varıldı', 'burada mevcut', 'raptiyede tik',
  ],
};
