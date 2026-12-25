import { path } from '#draw';

export const about = {
  name: { en: 'Hourglass', tr: 'Kum saati' },
  label: { en: 'Time left', tr: 'Kalan süre' },
  hint: {
    en: 'Time is running out, or waiting in line.',
    tr: 'Süre doluyor ya da sırada bekleniyor.',
  },
  topic: 'Time and documents',
  sectors: ['core'],
  words: { en: ['waiting', 'time left'], tr: ['bekle', 'uzun ömür', 'kalan süre'] },
  aliases: { sfSymbols: ['hourglass'] },
};

export function draw(p) {
  const a = p.roundCaps ? 4.4 + p.weight / 2 : 4.4;
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [6.4, 2 + half, 0],
          [17.6, 2 + half, 0],
          [17.6, 7.6],
          [13.6, 12],
          [17.6, 16.4],
          [17.6, 22 - half, 0],
          [6.4, 22 - half, 0],
          [6.4, 16.4],
          [10.4, 12],
          [6.4, 7.6],
        ],
        p,
      ),
    ],
    lines: [`M${a} ${2 + half}H${24 - a}M${a} ${22 - half}H${24 - a}`],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hourglass', 'waiting', 'please wait', 'time running out', 'sand timer', 'pending',
    'loading time', 'deadline', 'in queue', 'time left', 'countdown', 'on hold', 'be patient',
    'hold on a moment', 'is it done yet', 'almost out of time', 'sand falling in glass',
    'old time measuring device', 'still processing', 'under review', 'awaiting approval',
    'running late', 'last minutes', 'hang tight',
  ],
  tr: [
    'kum saati', 'bekle', 'bekleniyor', 'süre doluyor', 'lütfen bekleyin', 'sırada', 'kalan süre',
    'işlem sürüyor', 'zaman azalıyor', 'acele et', 'süre sınırı', 'bekleme', 'az zaman kaldı',
    'beklemede', 'biraz sabredin', 'daha bitmedi mi', 'vakit doluyor', 'son dakikalar',
    'işleminiz devam ediyor', 'camın içinde akan kum', 'iki ucu geniş ortası dar',
    'eskiden zaman ölçen', 'hemen bitecek', 'sıra bekliyorum', 'onay bekliyor', 'değerlendiriliyor',
    'son gün yaklaşıyor', 'vade doluyor', 'zaman geçiyor', 'bir dakika lütfen',
  ],
};
