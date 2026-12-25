import { evenRadius, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Breadcrumb', tr: 'Sayfa yolu' },
  topic: 'Search and navigation',
  sectors: ['software'],
  words: {
    en: ['breadcrumbs', 'breadcrumb trail', 'page path'],
    tr: ['ekmek kırıntısı', 'gezinme yolu', 'konum yolu'],
  },
};

export function draw(p) {
  return {
    // Home, a separator and the page you are on.
    body: [
      path(
        [
          [2, 11],
          [6.7, 5.8, 0.6],
          [11.4, 11],
          [11.4, 18.2],
          [2, 18.2],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    lines: [
      line(
        [
          [13.8, 8.4],
          [16.2, 12],
          [13.8, 15.6],
        ],
        noRadius(p),
      ),
    ],
    solid: [path(rect(18.5, 10.2, 3.6, 3.6), evenRadius(p, 1.1))],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'breadcrumb navigation', 'where am i on site', 'path to this page', 'home then category',
    'back to category', 'trail of links', 'site hierarchy', 'parent page', 'page hierarchy',
    'category path', 'links above the page title', 'current page path', 'go up one level',
    'navigation trail', 'you are here', 'lost on this site', 'how did i get here',
    'small words with arrows between', 'bread crumb', 'home products shoes',
    'step back one page level', 'location bar on a page', 'secondary navigation', 'path links',
    'retrace my steps', 'crumbs menu',
  ],
  tr: [
    'ekmek kırıntıları', 'hangi sayfadayım', 'sitede neredeyim', 'ana sayfadan buraya',
    'üst sayfaya dön', 'kategori yolu', 'kategoriye geri dön', 'bir üst seviye',
    'sayfa hiyerarşisi', 'sayfanın üstündeki yol', 'gezinti izi', 'bulunduğum sayfa',
    'üst kategori', 'sayfa sırası', 'adım adım sayfa yolu', 'sitede kayboldum',
    'nereden geldim buraya', 'bir önceki kategoriye çıkayım', 'araları ok olan küçük yazılar',
    'ana sayfa ürünler ayakkabı', 'ekmek kırıntısı menüsü', 'bredkramp', 'iz takibi menüsü',
    'bulunduğunuz yer', 'buradasınız', 'geldiğim yolu göster', 'yol çubuğu',
    'yan yana sıralı sayfa adları', 'menüde kaçıncı basamaktayım',
  ],
};
