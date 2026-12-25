import { path, rect } from '#draw';

export const about = {
  name: { en: '3D view', tr: 'Üç boyutlu görünüm' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: {
    en: ['3d model', 'three dimensional', 'view in 3d'],
    tr: ['3d', 'üç boyut', 'modeli çevir', '3b görünüm'],
  },
  aliases: { sfSymbols: ['view.3d'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3.6, 20, 16.8), p)],
    details: [
      'M6 8.4H10.6L8.4 11.2A2.4 2.4 0 1 1 6 15',
      'M13.6 8.4V15.6H14.8A3.6 3.6 0 0 0 14.8 8.4z',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    '3d view', '360 view', 'rotate the product', 'spin it around', 'see all angles',
    'see the back side', 'cube', '3d preview', '3d modelling', '3d object', 'view in your room',
    'augmented reality', 'ar view', 'perspective view', 'orbit', 'turn it with finger',
    'isometric box', 'interactive model', 'virtual look', 'three d', 'see it from every side',
  ],
  tr: [
    'üç boyutlu', '3 boyutlu gör', 'her açıdan bak', 'etrafında döndür', 'ürünü çevirerek incele',
    '360 derece', '360 görünüm', 'arkasını da göreyim', 'yandan nasıl duruyor',
    'parmağımla döndüreyim', 'küp şekli', 'perspektif küp', 'derinlikli görünüm', 'hacimli model',
    'üç b', 'maket görünümü', 'sanal inceleme', 'modeli aç', 'üç boyutlu önizleme',
    'üç boyutlu tasarım', 'modelleme', 'odamda nasıl durur', 'artırılmış gerçeklik', 'küpü döndür',
    'döndürülebilir görsel', 'gerçek gibi incele',
  ],
};
