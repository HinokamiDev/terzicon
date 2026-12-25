import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Map', tr: 'Harita' },
  hint: { en: 'The map itself opens.', tr: 'Haritanın kendisi açılıyor.' },
  topic: 'Stores and places',
  sectors: ['core'],
  words: { en: ['show on map'], tr: ['haritada göster', 'yetkili servisler'] },
  aliases: { sfSymbols: ['map'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 5.6],
          [8.6, 3, 0.2],
          [15.4, 5.6, 0.2],
          [22, 3],
          [22, 18.4],
          [15.4, 21, 0.2],
          [8.6, 18.4, 0.2],
          [2, 21],
        ],
        maxRadius(p, 1.6),
      ),
    ],
    details: ['M8.6 3V18.4M15.4 5.6V21'],
    cutouts: ['M8.6 1V21M15.4 3V23'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'map', 'show on map', 'map view', 'folded map', 'geography', 'city map', 'open map',
    'find locations', 'area', 'store locator', 'where is it', 'where are you located',
    'see branches around', 'paper you unfold', 'satellite view', 'streets', 'tourist paper',
    'find us', 'chart of the land', 'zoom to region', 'neighborhood', 'all our locations',
    'browse by area',
  ],
  tr: [
    'harita', 'haritada göster', 'harita görünümü', 'katlanmış harita',
    'yetkili servisler haritada', 'atlas', 'nerede', 'yerleri göster', 'şehir haritası',
    'yol haritası', 'bölge', 'haritayı aç', 'yakındaki bayiler', 'konumlara bak', 'kroki',
    'hangi semtte', 'bana en yakın şube nerede', 'üçe katlanan kağıt', 'nerelerdesiniz', 'coğrafya',
    'pafta', 'kuşbakışı bak', 'ilçe seç', 'bizi haritada bulun', 'listeden değil haritadan bak',
    'uydu görüntüsü', 'turist kağıdı', 'mahalle', 'sokakları gör', 'plan', 'size en yakın noktalar',
  ],
};
