import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Browser', tr: 'Tarayıcı' },
  topic: 'Software and work',
  sectors: ['core'],
  words: {
    en: ['website', 'web page', 'window', 'tab'],
    tr: ['web sitesi', 'internet sitesi', 'site penceresi', 'sekme'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3, 20, 18), p)],
    details: ['M2 9H22'],
    dots: p.simple ? null : [circle(6, 6.6, 0.95), circle(9.2, 6.6, 0.95)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'visit our website', 'surf the web', 'go online', 'web design', 'page preview',
    'i need a website', 'desktop view', 'internet page', 'open website', 'landing page',
    'use without installing', 'visit site', 'browser', 'web browser', 'window', 'webpage',
    'website', 'tab', 'web', 'address bar', 'app window', 'open in browser', 'web view',
  ],
  tr: [
    'internete gir', 'internette gezin', 'sayfa görünümü', 'web tasarım',
    'site yaptırmak istiyorum', 'internet sayfam', 'sitemizi ziyaret edin', 'masaüstü görünümü',
    'açılır pencere', 'sayfa önizleme', 'tarayıcıdan devam et', 'siteye girmek istiyorum',
    'web sitemiz', 'sörf yapmak', 'uygulama indirmeden kullan', 'tarayıcı', 'internet tarayıcısı',
    'tarayıcı penceresi', 'web sitesi', 'web sayfası', 'sekme', 'pencere', 'internet',
    'adres çubuğu', 'siteyi aç', 'çevrimiçi', 'uygulama penceresi', 'web arayüzü',
    'üstte üç nokta pencere',
  ],
};
