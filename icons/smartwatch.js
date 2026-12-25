import { line, maxRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Smartwatch', tr: 'Akıllı saat' },
  label: { en: 'Wearables', tr: 'Akıllı saatler' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: { en: ['wearable', 'wearables'], tr: ['giyilebilir teknoloji', 'kol saati'] },
  aliases: { sfSymbols: ['applewatch'] },
};

export function draw(p) {
  return {
    body: [path(rect(4.6, 6, 14.8, 12), p)],
    lines: [
      line(
        [
          [8, 6.4],
          [8.6, 2 + p.weight / 2],
          [15.4, 2 + p.weight / 2],
          [16, 6.4],
        ],
        maxRadius(p, 1),
      ),
      line(
        [
          [8, 17.6],
          [8.6, 22 - p.weight / 2],
          [15.4, 22 - p.weight / 2],
          [16, 17.6],
        ],
        maxRadius(p, 1),
      ),
    ],
    details: [
      line(
        [
          [12, 9.4],
          [12, 12.4],
          [14.4, 13.8],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'smartwatch', 'smart watch', 'wearable', 'wristwatch', 'watch', 'fitness tracker',
    'fitness band', 'wrist device', 'wearable tech', 'sport watch', 'watch strap', 'digital watch',
    'counts my steps', 'tells time on wrist', 'heart rate on wrist', 'sleep tracker', 'timepiece',
    'messages on my wrist', 'running watch', 'connected watch', 'watch face', 'wear it on your arm',
    'health band', 'step counter', 'watch device', 'sports watch', 'watch app',
  ],
  tr: [
    'akıllı saat', 'kol saati', 'saat', 'giyilebilir teknoloji', 'bileklik', 'akıllı bileklik',
    'dijital saat', 'bilek cihazı', 'spor saati', 'adım sayar saat', 'saat modelleri',
    'koluma takılan saat', 'giyilebilir cihaz', 'kordonlu saat', 'kolumdan mesaj okuyayım',
    'nabız ölçen', 'bileğe takılan ekran', 'uyku takibi yapan', 'kaç adım attım',
    'telefona bağlanan saat', 'kayış', 'kol saatine bildirim gelsin', 'koşarken takılan', 'kadran',
    'akıllı bilezik', 'spor bilekliği', 'saat al', 'kalp atışımı izle', 'dokunmatik saat',
    'erkek saatleri', 'kol saati ekranlı', 'dijital kol saati', 'bileklik saat',
    'fitness bilekliği', 'adım sayan saat', 'kare kadranlı saat', 'saate bildirim', 'saatim',
    'bilekte cihaz', 'saat uygulaması cihazı',
  ],
};
