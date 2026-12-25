import { path, rect } from '#draw';

export const about = {
  name: { en: 'Tabs', tr: 'Sekmeler' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['tab bar', 'tabbed view', 'browser tabs'],
    tr: ['sekme çubuğu', 'sekmeli görünüm', 'açık sekmeler'],
  },
};

export function draw(p) {
  return {
    // The first tab is open: no line between it and the page below.
    body: [path(rect(2, 2.6, 20, 18.8), p)],
    details: ['M10 2.6V9.4H22M16 2.6V9.4'],
    cutouts: ['M10 0V9.4H24M16 0V9.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'switch tab', 'open tabs', 'active tab', 'selected tab', 'tab navigation', 'tab panel',
    'too many tabs open', 'tabbed window', 'close other tabs', 'window with tabs', 'tab group',
    'page tabs', 'content tabs', 'next tab', 'reopen closed page', 'several pages at once',
    'ears on a folder', 'headings side by side', 'incognito tab', 'pin a tab',
    'click to change the content', 'description and reviews', 'index dividers', 'tabbed menu',
    'tab strip',
  ],
  tr: [
    'sekme aç', 'sekme değiştir', 'seçili sekme', 'sekmeler arası geçiş', 'çok sekme açık',
    'sekmeli pencere', 'diğer sekmeleri kapat', 'sekme grubu', 'sekme paneli', 'içerik sekmeleri',
    'yan sekme', 'etkin sekme', 'üstünde sekmeler olan pencere', 'sonraki sekme',
    'sayfaları aynı anda açık tutmak', 'kapattığım sayfayı geri aç', 'dosya klasörü kulakçığı',
    'üstteki yan yana başlıklar', 'yeni sayfada aç', 'teb', 'sekmeyi sabitle', 'gizli sekme',
    'tıklayınca içerik değişen başlıklar', 'açıklama yorumlar iade koşulları', 'on tane sayfa açık',
    'bölümler arası geçiş', 'sekmeli menü',
  ],
};
