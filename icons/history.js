import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'History', tr: 'Geçmiş' },
  hint: { en: 'A list of earlier activity.', tr: 'Önceki hareketler listeleniyor.' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['recent', 'recently viewed'],
    tr: ['son gezilenler', 'gezdiklerim', 'geçmiş kuponlarım', 'önceki'],
  },
  aliases: {
    sfSymbols: ['clock.arrow.circlepath', 'clock.arrow.trianglehead.counterclockwise.rotate.90'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const radius = 9.8 - half;
  const at = (degrees) =>
    `${round(12 + radius * Math.cos((degrees * Math.PI) / 180))} ${round(12 + radius * Math.sin((degrees * Math.PI) / 180))}`;
  return {
    lines: [
      `M${at(-150)}A${radius} ${radius} 0 1 1 ${at(165)}`,
      line(
        [
          [2.2 + half, 3.2],
          [2.2 + half, 7.8],
          [7.8, 7.8],
        ],
        noRadius(p),
      ),
      'M12 6.8V12.4L15.8 14.8',
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'history', 'recent', 'recently viewed', 'past activity', 'browsing history', 'order history',
    'earlier activity', 'recents', 'activity log', 'recent searches', 'past', 'clock arrow back',
    'view history', 'what was i looking at', 'lost that page', 'what did i buy before',
    'go back in time', 'buy it again', 'previously', 'past orders', 'logbook', 'earlier',
    'things i viewed', 'rewind time', 'track record',
  ],
  tr: [
    'geçmiş', 'son gezilenler', 'gezdiklerim', 'daha önce baktıklarım', 'geçmiş işlemler',
    'önceki hareketler', 'son aramalar', 'geçmiş kuponlarım', 'geriye dönen saat',
    'demin neye bakmıştım', 'hareket dökümü', 'kayıtlar', 'eski işlemlerim', 'son görüntülenenler',
    'tarihçe', 'az önce baktığım ürün', 'kaybettim o sayfayı', 'dün ne almıştım',
    'evvelki siparişler', 'tekrar göster baktığımı', 'bugüne kadar ne yaptım', 'mazi',
    'daha önce ne harcadım', 'eskiden aldıklarım', 'geriye sar zamanı', 'arşiv', 'önceden',
    'aynısından tekrar al', 'ters yöne dönen saat', 'neler yapmışım', 'eski kayıtlar',
  ],
};
