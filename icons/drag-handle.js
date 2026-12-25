import { dot } from '#draw';

export const about = {
  name: { en: 'Drag handle', tr: 'Tut ve taşı' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['drag', 'reorder', 'grip', 'six dots', 'move'],
    tr: ['sürükle', 'sırasını değiştir', 'tutamaç', 'altı nokta'],
  },
};

export function draw(p) {
  return {
    solid: [8.6, 15.4].flatMap((x) => [5, 12, 19].map((y) => dot({ ...p }, x, y))),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'drag and drop', 'drag to reorder', 'grab', 'grab here', 'move item', 'sort manually',
    'rearrange', 'hold and move', 'press and hold', 'dotted handle', 'two rows of dots',
    'change order', 'move up or down', 'move row', 'reorder list', 'put this on top', 'wrong order',
    'draggable', 'sortable', 'handle',
  ],
  tr: [
    'sırala', 'yerini değiştir', 'taşı', 'sürükle bırak', 'basılı tut', 'tutup çek',
    'noktalı tutamaç', 'noktalardan tut', 'iki sıra nokta', 'sürükleme kolu', 'yukarı aşağı taşı',
    'listeyi düzenle', 'yukarı almak istiyorum', 'bunu en üste koy', 'sırayı ben belirleyeyim',
    'öğeyi kaydır', 'elle sırala', 'kulp', 'tutma yeri', 'parmağınla sürükle', 'satırı taşı',
    'bölümü taşı', 'bunun yeri burası değil', 'dosyayı buraya sürükle', 'kartı taşı',
    'önceliği değiştir',
  ],
};
