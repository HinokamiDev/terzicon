export const about = {
  name: { en: 'Link', tr: 'Bağlantı' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['url', 'hyperlink', 'copy link', 'chain', 'web address'],
    tr: ['bağlantıyı kopyala', 'web adresi', 'zincir'],
  },
  aliases: { sfSymbols: ['link'] },
};

export function draw() {
  return {
    lines: [
      'M9.6 14.4L14.4 9.6',
      'M11 7.2L13.2 5A4.2 4.2 0 0 1 19 10.8L16.8 13',
      'M13 16.8L10.8 19A4.2 4.2 0 0 1 5 13.2L7.2 11',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'share this page', 'get the link', 'link not working', 'broken link', 'invite link',
    'short link', 'clickable text', 'page address', 'send me the link', 'joined loops', 'copy url',
    'website address', 'hyperlink', 'chain link', 'copy link', 'insert link', 'web address', 'href',
    'permalink', 'attach link', 'two rings', 'connect',
  ],
  tr: [
    'arkadaşıma linki atacağım', 'adresi kopyala', 'sayfanın linkini al', 'internet adresi',
    'tıklayınca açılan yazı', 'mavi altı çizili yazı', 'davet linki', 'paylaşım linki',
    'link bozuk', 'link açılmıyor', 'siteye git', 'halkalı zincir', 'birbirine geçmiş halkalar',
    'kısa link', 'bağlantı', 'link', 'zincir halkası', 'url', 'iki halka', 'bağlantıyı kopyala',
    'web adresi', 'adres satırı', 'linki ver', 'linkini gönder', 'bağlantı ekle', 'köprü',
    'sayfa adresi', 'iç içe halka', 'linke tıkla',
  ],
};
