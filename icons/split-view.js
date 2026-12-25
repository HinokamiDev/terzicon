import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Split view', tr: 'Bölünmüş görünüm' },
  topic: 'Search and navigation',
  sectors: ['software', 'education'],
  words: {
    en: ['split screen', 'split window', 'two windows', 'dual pane'],
    tr: ['bölünmüş ekran', 'yan yana görünüm', 'iki pencere', 'ekranı bölme'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3.6, 20, 16.8), evenRadius(p, 2.6))],
    details: ['M12 3.6V20.4'],
    cutouts: ['M12 2V22'],
    // The grip that moves the border between the two halves.
    dots: [path(rect(10, 8.4, 4, 7.2), evenRadius(p, 2))],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'two apps at once', 'screen in half', 'open side by side', 'multitasking', 'two panes',
    'divide the screen', 'compare two pages', 'split editor', 'half and half', 'drag the divider',
    'work in two windows', 'view both', 'double window', 'left and right panes',
    'read and write together', 'watch and take notes', 'code next to preview',
    'screen cut down the middle', 'snap windows', 'half screen each', 'original beside translation',
    'two documents at once', 'side by side mode', 'before and after view', 'tablet two apps',
    'window divided in two', 'second pane',
  ],
  tr: [
    'ekranı böl', 'ekranı ikiye böl', 'iki uygulama yan yana', 'pencereleri yan yana aç',
    'yan yana aç', 'iki sayfayı yan yana koy', 'ikili ekran', 'yarı yarıya', 'ortadan böl',
    'çoklu görev', 'aynı anda iki pencere', 'sağda biri solda biri', 'ikisini birden göster',
    'araya çizgi çek', 'bir yandan okuyup yazmak', 'çift pencere', 'splitskrin',
    'aynı ekranda iki uygulama', 'hem video hem not', 'bir yanda metin yanda önizleme',
    'ikiye ayrılmış pencere', 'yarım ekran yap', 'orijinali ve çeviriyi yan yana',
    'ortasında çizgi olan ekran', 'ekranı paylaştır', 'iki belgeyi karşılıklı aç', 'çift panel',
    'tablette iki uygulama', 'önce sonra görünümü', 'karşılıklı iki sayfa', 'sekmeyi yana al',
  ],
};
