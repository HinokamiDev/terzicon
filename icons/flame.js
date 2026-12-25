export const about = {
  name: { en: 'Flame', tr: 'Alev' },
  label: { en: 'Popular', tr: 'Çok ilgi görüyor' },
  topic: 'Price and offers',
  sectors: ['shopping'],
  words: {
    en: ['hot', 'fire', 'popular', 'trending'],
    tr: ['çok ilgi gören', 'son ürünler', 'tükeniyor', 'popüler', 'trend'],
  },
  aliases: { sfSymbols: ['flame'] },
};

export function draw() {
  return {
    body: [
      'M12.4 2C12.8 6 19.4 8.8 19.4 14.6A7.4 7.4 0 0 1 4.6 14.6C4.6 11.6 6.2 9.6 7.4 7.6C7.9 9.4 8.7 10.3 9.8 10.6C9.2 7.2 10.4 4.2 12.4 2z',
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'flame', 'fire', 'hot', 'trending', 'popular', 'burn', 'selling fast', 'heat', 'lit',
    'best seller', 'in demand', 'almost gone', 'blaze', 'hurry before its gone',
    'everyone wants it', 'whats hot right now', 'campfire', 'spicy', 'on fire', 'streak',
    'flying off the shelves', 'talk of the town', 'viral', 'burning', 'must have',
  ],
  tr: [
    'alev', 'ateş', 'çok ilgi gören', 'popüler', 'tükeniyor', 'son ürünler', 'trend', 'kapış kapış',
    'çok talep var', 'sıcak', 'yanıyor', 'gündemde', 'herkes bunu alıyor', 'çok satanlar', 'yangın',
    'kaçırma bitiyor', 'stokta az kaldı', 'ortalık yanıyor', 'moda olan', 'yok satıyor',
    'kamp ateşi', 'od', 'nar gibi kızgın', 'en çok konuşulan', 'acı seviyesi',
    'seri yaptım günlerce', 'sıcak fırsat', 'herkesin gözü bunda', 'revaçta', 'tutuşan', 'yakıcı',
  ],
};
