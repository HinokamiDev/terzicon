import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Stopwatch', tr: 'Kronometre' },
  topic: 'Time and documents',
  sectors: ['food', 'software', 'health'],
  words: {
    en: ['timer', 'countdown', 'how long', 'time it'],
    tr: ['süre tut', 'geri sayım', 'zamanlayıcı', 'kaç dakika'],
  },
  aliases: { sfSymbols: ['stopwatch'] },
};

export function draw(p) {
  return {
    body: [circle(12, 13.6, 8.4)],
    details: ['M12 9V13.8'],
    lines: [
      'M12 5.6V3',
      `M${round(8.8 + capInset(p))} ${round(2 + p.weight / 2)}H${round(15.2 - capInset(p))}`,
      'M18.4 7.4L20.2 5.6',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sale ends soon', 'time is running out', 'time left', 'limited time', 'hurry',
    'how fast did i run', 'start the clock', 'press to start timing', 'clock with button on top',
    'cooking time', 'session expires', 'minutes left', 'stopwatch', 'timer', 'chronometer',
    'time trial', 'lap time', 'measure time', 'countdown', 'speed test', 'seconds', 'race timer',
    'timing', 'duration', 'sports watch',
  ],
  tr: [
    'kampanya bitmesine ne kadar kaldı', 'son saatler', 'indirim bitiyor', 'sepet süresi',
    'süre doluyor', 'kaç saniyede koştum', 'koşu süresi', 'yumurta kaç dakika',
    'üstünde düğmesi olan saat', 'basınca süreyi başlatan', 'süreyi başlat', 'hazırlanma süresi',
    'ne kadar sürer', 'doğrulama kodunun süresi', 'sayaç', 'kronometre', 'süre tut', 'süre ölç',
    'zaman tut', 'saniye sayacı', 'süre sayar', 'yarış süresi', 'antrenman süresi', 'tur süresi',
    'hız ölçümü', 'geri sayım', 'kaç saniye', 'zaman ölçer', 'tuşlu yuvarlak saat', 'sınav süresi',
  ],
};
