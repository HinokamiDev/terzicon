import { circle, line, noRadius } from '#draw';

export const about = {
  name: { en: 'Clock', tr: 'Saat' },
  label: { en: 'Time', tr: 'Saat' },
  hint: { en: 'The time, or opening hours.', tr: 'Saat ya da çalışma saatleri.' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: { en: ['zaman', 'time', 'duration', 'pending'], tr: ['süre', 'geç kaldı', 'bekleyen'] },
  aliases: { sfSymbols: ['clock'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: [
      line(
        [
          [12, 6.4],
          [12, 12.4],
          [16, 14.8],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'clock', 'time', 'hours', 'opening hours', 'schedule', 'duration', 'time of day', 'hour',
    'clock face', 'what time', 'pending', 'timer', 'business hours', 'are you open now',
    'when do you close', 'how long will it take', 'open on sundays', 'running late', 'minutes',
    'wall clock', 'ticking', 'whats the time', 'waiting time', 'last few hours',
    'hands on a dial', 'reading time', 'minutes to read',
  ],
  tr: [
    'saat', 'zaman', 'süre', 'çalışma saatleri', 'kaçta açık', 'akrep yelkovan', 'yuvarlak saat',
    'kaç saat sürer', 'bekleyen', 'geç kaldı', 'vakit', 'randevu saati', 'açılış kapanış',
    'zamanlama', 'saat kaçta', 'şu an açık mısınız', 'kapandınız mı', 'kaça kadar açıksınız',
    'hafta sonu açık mı', 'ne kadar sürer', 'vaktim yok', 'geç kalıyorum', 'mesai saatleri',
    'dakika', 'duvar saati', 'kaç dakika kaldı', 'saat kaç', 'tik tak', 'müsait saatler',
    'sıra bekliyor', 'son saatler', 'çalışma süresi', 'okuma süresi', 'dakika okuma',
    'kaç dakikada okunur',
  ],
};
