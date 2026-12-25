export const about = {
  name: { en: 'Sticker', tr: 'Çıkartma' },
  topic: 'Contact',
  sectors: ['software', 'shopping'],
  words: {
    en: ['decal', 'adhesive label', 'peel off sticker', 'sticker pack'],
    tr: ['yapışkanlı etiket', 'yapıştırma', 'sticker', 'çıkartma paketi'],
  },
};

export function draw() {
  return {
    body: ['M22 12A10 10 0 1 0 12 22z'],
    details: ['M12 23V17A5 5 0 0 1 17 12H23'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'stickers', 'peel', 'add sticker', 'peel off', 'stick on', 'emoji sticker', 'badge sticker',
    'vinyl', 'circle with peeled corner', 'curled corner', 'laptop sticker', 'send a sticker',
    'sticker sheet', 'adhesive', 'round sticker', 'wall decal', 'custom stickers', 'bumper sticker',
    'die cut label', 'sticky picture', 'kids reward stickers', 'sticker album',
    'print my logo stickers', 'scrapbook decoration', 'label wont come off', 'chat sticker',
    'notebook decoration', 'peelable round tag',
  ],
  tr: [
    'çıkartma', 'etiket yapıştır', 'köşesi kalkık', 'çıkartma ekle', 'sticker paketi', 'süsleme',
    'hikayeye çıkartma', 'köşesi kıvrık yuvarlak', 'soyulan etiket', 'bant etiket',
    'çıkartma gönder', 'yuvarlak etiket', 'arkası yapışkan', 'laptop çıkartması', 'soyup yapıştır',
    'köşesinden soyulan', 'vinil etiket', 'yapışkan resim', 'stiker', 'defter süsü', 'okul etiketi',
    'whatsapp stickerı yap', 'çocuklara ödül yıldızı', 'amblem yapıştırması', 'jelatinli etiket',
    'araba camı yapıştırması', 'duvar stickerı', 'kask süsü', 'özel kesim etiket baskı',
    'çıkmayan etiket kalıntısı', 'etiket bastır', 'kenarı kalkmış pul', 'albüme yapıştırılan resim',
  ],
};
