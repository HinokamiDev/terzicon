import { evenRadius, ground, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Monitor', tr: 'Monitör' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'software'],
  words: {
    en: ['desktop computer', 'computer screen', 'pc monitor', 'display'],
    tr: ['masaüstü bilgisayar', 'bilgisayar ekranı', 'ekran', 'display'],
  },
};

export function draw(p) {
  return {
    // The chin under the picture and the broad neck tell it from the TV.
    body: [path(rect(2, 2, 20, 15.6), evenRadius(p, 2.6))],
    details: ['M2 12H22'],
    cutouts: ['M0 12H24'],
    solid: [
      path(
        [
          [9.6, 17, 0],
          [14.4, 17, 0],
          [15.2, 21, 0],
          [8.8, 21, 0],
        ],
        noRadius(p),
      ),
    ],
    lines: [ground(p, 6, 18)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'screen', 'screen size', 'flat screen', 'screen resolution', 'viewport', 'screen specs',
    'blank screen', 'desktop', 'workstation', 'desktop view', 'desktop site', 'computer monitor',
    'desktop setup', 'lcd', 'all in one', 'second screen', 'office computer', 'gaming monitor',
    'my computer', 'screen on a stand', 'desktop version', 'external screen', 'gaming screen',
    '27 inch', 'display settings', 'open on computer', 'big screen on desk', 'view on large screen',
  ],
  tr: [
    'boş ekran', 'görüntü paneli', 'ekran boyutu', 'ekran özellikleri', 'ekran koruyucu',
    'ekran çözünürlüğü', 'masaüstü', 'pc', 'ayaklı ekran', 'iş istasyonu', 'masaüstü görünümü',
    'web görünümü', 'büyük ekran', 'ofis bilgisayarı', 'masaüstü sitesi', 'ikinci ekran',
    'oyuncu monitörü', 'bilgisayardan gir', 'masa üstünde duran ekran', 'bilgisayarımı göster',
    'masaüstü sürümü', '27 inç', 'oyuncu ekranı', 'ekranı paylaş', 'bilgisayarda aç',
    'ofis masası ekranı', 'bilgisayardan giriş', 'görüntü ayarları', 'bilgisayar mağazası',
  ],
};
