import { path, rect } from '#draw';

export const about = {
  name: { en: 'Layout', tr: 'Sayfa düzeni' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['page layout', 'template', 'wireframe', 'page structure'],
    tr: ['yerleşim', 'şablon', 'sayfa iskeleti', 'sayfa yapısı'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 2, 20, 20), p)],
    details: ['M2 8.6H22M9.4 8.6V22'],
    cutouts: ['M0 8.6H24M9.4 8.6V24'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'layout', 'header and sidebar', 'change the layout', 'website layout', 'page template',
    'header side column content', 'arrange the page', 'theme layout', 'page builder',
    'screen layout', 'page sections', 'choose a template', 'design the page', 'site skeleton',
    'arrange page areas', 'content area', 'my page is a mess', 'where should things go',
    'page split into boxes', 'like a newspaper page', 'two column page', 'one column or two',
    'landing page design', 'homepage structure', 'magazine spread', 'block editor', 'typesetting',
    'header main footer',
  ],
  tr: [
    'düzen', 'sayfa şablonu', 'üst bant ve yan sütun', 'düzeni değiştir', 'yerleşimi seç',
    'sayfa tasarımı', 'site iskeleti', 'sayfa kur', 'ekran düzeni', 'tema düzeni', 'hazır şablon',
    'sayfayı düzenle', 'sayfa bölümleri', 'bölümleri yerleştir', 'görünüm düzeni', 'tel kafes',
    'sitem karman çorman duruyor', 'neyi nereye koysam', 'kutulara bölünmüş sayfa',
    'gazete sayfası gibi', 'mizanpaj', 'leyaut', 'başlık menü içerik alanı', 'anasayfa tasarımı',
    'web sitesi yaptırmak', 'broşür düzeni', 'dergi sayfası', 'tek sütun iki sütun',
    'sayfaya bölüm ekle',
  ],
};
