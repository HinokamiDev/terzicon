import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Dashboard', tr: 'Panel' },
  topic: 'Software and work',
  sectors: ['finance', 'software'],
  words: {
    en: ['admin panel', 'overview', 'widgets', 'home screen'],
    tr: ['yönetim paneli', 'kontrol paneli', 'özet ekran', 'kutucuklar'],
  },
  aliases: { sfSymbols: ['rectangle.3.group'] },
};

export function draw(p) {
  return {
    body: [
      path(rect(2, 2, 9, 11.6), evenRadius(p, 1.7)),
      path(rect(13, 2, 9, 6.8), evenRadius(p, 1.7)),
      path(rect(2, 15.6, 9, 6.4), evenRadius(p, 1.7)),
      path(rect(13, 10.8, 9, 11.2), evenRadius(p, 1.7)),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'control panel', 'admin dashboard', 'at a glance', 'summary page', 'management screen',
    'tiles layout', 'four boxes of different sizes', 'back office', 'stats screen',
    'my account summary', 'go to dashboard', 'everything in one place', 'seller dashboard',
    'widget grid', 'bento layout', 'main overview', 'admin area', 'how things are going',
    'monitoring screen', 'home tiles',
  ],
  tr: [
    'gösterge paneli', 'yönetici ekranı', 'genel bakış', 'genel durum', 'özet sayfası',
    'ana kontrol ekranı', 'her şey tek ekranda', 'durumu bir bakışta gör', 'kare kutular düzeni',
    'farklı boyda dört kutu', 'yönetime giriş', 'yönetici paneli', 'istatistik ekranı',
    'işlerin özeti', 'bugün neler olmuş', 'gösterge tablosu', 'hesabımın özeti', 'panele git',
    'yönetim ekranını aç', 'bileşen ekle', 'parçalı ana ekran', 'raporların toplu görünümü',
    'mağaza paneli', 'satıcı paneli', 'bento düzeni', 'takip ekranı',
  ],
};
