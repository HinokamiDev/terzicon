import { capInset, evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Folder tree', tr: 'Klasör ağacı' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['directory tree', 'folder structure', 'folder hierarchy', 'file tree'],
    tr: ['dizin ağacı', 'klasör yapısı', 'dosya ağacı', 'klasör hiyerarşisi'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const folder = (y) =>
    path(
      [
        [9.4, y],
        [14.2, y],
        [15.6, y + 1.8, 0.4],
        [22, y + 1.8],
        [22, y + 9],
        [9.4, y + 9],
      ],
      evenRadius(p, 1.5),
    );
  return {
    body: [folder(2), folder(13)],
    lines: [
      line(
        [
          [2 + half, 2 + capInset(p)],
          [2 + half, 18.4],
          [9.8, 18.4],
        ],
        evenRadius(p, 2),
      ),
      `M${2 + half} 7.4H9.8`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'folders inside folders', 'project structure', 'file explorer', 'nested folders', 'subfolders',
    'all folders', 'directory listing', 'browse directories', 'show folder tree',
    'repository structure', 'where is my file', 'expand folders', 'site map of files',
    'folder navigation', 'two folders on a branch', 'organize folders', 'branching folders',
    'parent and child folders', 'root directory', 'editor sidebar files', 'file path',
    'hierarchy of folders', 'tree view', 'category tree', 'choose destination folder',
    'drill into folders',
  ],
  tr: [
    'klasör içinde klasör', 'iç içe klasörler', 'alt klasörler', 'proje yapısı', 'dosya gezgini',
    'klasörleri listele', 'bütün klasörler', 'dizin yapısı', 'dallanan klasörler', 'klasör düzeni',
    'dosyam hangi klasörde', 'klasörleri gez', 'klasörleri aç kapa', 'dosya düzeni', 'depo yapısı',
    'dosyaları düzenle', 'klasörler dallanıyor', 'soy ağacı gibi klasörler', 'alt alta klasörler',
    'ana klasör ve altları', 'klasör altında klasör', 'hiyerarşik klasör', 'sol menüde klasörler',
    'kod editörü gezgini', 'dosya yolu', 'kök dizin', 'kategori ağacı', 'konum seç klasör',
    'sunucudaki dosyalar', 'proje dosyaları listesi',
  ],
};
