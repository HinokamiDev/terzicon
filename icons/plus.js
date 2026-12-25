export const about = {
  name: { en: 'Plus', tr: 'Ekle' },
  label: { en: 'Add', tr: 'Ekle' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['add', 'create', 'new post'],
    tr: ['oluştur', 'yeni ekle', 'artı', 'gönderi oluştur'],
  },
  aliases: { sfSymbols: ['plus', 'plus.circle'] },
};

export function draw(p) {
  const a = p.roundCaps ? 4 + p.weight / 2 : 4;
  return {
    lines: [`M12 ${a}V${24 - a}M${a} 12H${24 - a}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'plus', 'add', 'new', 'create', 'add new', 'plus sign', 'create new', 'increase', 'insert',
    'add item', 'compose', 'increment', 'one more', 'add another', 'start a new one',
    'more of this', 'new address', 'append', 'put in extra', 'make one', 'add a row', 'new card',
    'cross with equal arms', 'extra',
  ],
  tr: [
    'ekle', 'artı', 'yeni ekle', 'oluştur', 'yeni', 'artı işareti', 'yeni oluştur', 'bir tane daha',
    'gönderi oluştur', 'sayıyı artır', 'ilave', 'ilave et', 'yeni kayıt',
    'bir şey eklemek istiyorum', 'toplama işareti', 'bir tane daha istiyorum', 'adedi çoğalt',
    'üstüne koy', 'başka adres gireyim', 'yeni kart tanımla', 'sıfırdan başlat', 'fazladan',
    'katmak', 'listeye yenisini yaz', 'çoğalt', 'boş satır aç', 'yeni kişi gir', 'haç gibi işaret',
    'zait', 'yeni adres',
  ],
};
