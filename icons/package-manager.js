import { evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Package manager', tr: 'Paket deposu' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['dependencies', 'dependency tree', 'libraries', 'package registry'],
    tr: ['bağımlılıklar', 'bağımlılık ağacı', 'kütüphaneler', 'paket yöneticisi'],
  },
};

export function draw(p) {
  const hex = (x, y, r) =>
    Array.from({ length: 6 }, (_, i) => [
      round(x + r * Math.sin((i * Math.PI) / 3)),
      round(y - r * Math.cos((i * Math.PI) / 3)),
      0.6,
    ]);
  const soft = evenRadius(p, 1.4);
  return {
    // One package on top, and the two packages it needs.
    body: [path(hex(12, 8, 6), soft)],
    details: ['M6.8 5L12 8L17.2 5M12 8V14'],
    solid: [path(hex(5.4, 18.4, 3.6), soft), path(hex(18.6, 18.4, 3.6), soft)],
    lines: ['M5.4 18.4L8.6 12M18.6 18.4L15.4 12'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'install packages', 'install a library', 'update dependencies', 'required packages',
    'software packages', 'connected boxes', 'cubes joined by lines', 'module registry',
    'package list', 'third party libraries', 'project dependencies', 'outdated packages',
    'plugin library', 'developer packages', 'boxes in a tree', 'package versions', 'npm',
    'pip install', 'module not found', 'version conflict', 'reinstall modules', 'package installer',
    'open source packages', 'dependency hell', 'software supply chain', 'add a package', 'lockfile',
    'stacked cubes of code',
  ],
  tr: [
    'paket kur', 'kütüphane kur', 'bağımlılıkları güncelle', 'gerekli paketler',
    'yazılım paketleri', 'birbirine bağlı kutular', 'çizgiyle bağlı küpler', 'paket listesi',
    'dış kütüphaneler', 'projenin kullandığı paketler', 'eski sürüm paketler', 'modül deposu',
    'yazılım kütüphanesi', 'paket sürümleri', 'kutulardan ağaç', 'kurulum hata verdi modül eksik',
    'kütüphane çakışması', 'eklentileri güncelle', 'yazılımcı deposu', 'sürüm uyuşmazlığı',
    'modül indir', 'kod kütüphanesi ekle', 'koli koli yazılım', 'küp şeklinde kutular',
    'hazır kod paketi', 'bağımlılık hatası', 'açık kaynak paketler', 'paket yükleyici',
    'yazılım tedarik zinciri',
  ],
};
