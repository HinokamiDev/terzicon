import { path, rect } from '#draw';

export const about = {
  name: { en: 'Appointment', tr: 'Randevu' },
  hint: { en: 'A day is being picked.', tr: 'Gün seçiliyor.' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['calendar', 'date', 'booking', 'schedule', 'reservation', 'event', 'events'],
    tr: [
      'takvim',
      'tarih',
      'gün',
      'rezervasyon',
      'servis randevusu',
      'etkinlik',
      'etkinlikler',
      'rezervasyonlarım',
    ],
  },
  aliases: { sfSymbols: ['calendar'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const top = 2 + (p.roundCaps ? half : 0);
  const bottom = p.roundCaps ? 4.6 : 5;
  return {
    body: [
      path(
        [
          [2.5, 4],
          [21.5, 4],
          [21.5, 10.4, 0],
          [2.5, 10.4, 0],
        ],
        p,
      ),
    ],
    lines: [
      path(rect(2.5 + half, 4 + half, 19 - p.weight, 18 - p.weight), p),
      `M7.5 ${top}V${bottom}M16.5 ${top}V${bottom}`,
    ],
    solid: [path(p.simple ? rect(12.6, 13.4, 5.4, 5, 0.4) : rect(13, 13.6, 4.6, 4.6, 0.4), p)],
  };
}

export const options = { maxWeight: 2.5, tintOutline: (shape) => [shape.lines[0]] };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'appointment', 'calendar', 'date', 'book', 'booking', 'pick a date', 'schedule a visit',
    'reservation', 'date picker', 'book appointment', 'service booking', 'month', 'day',
    'when are you free', 'book a visit', 'reserve a slot', 'arrange a meeting', 'set a day',
    'availability', 'change my booking', 'wall calendar', 'see free days', 'plan ahead', 'diary',
    'fix a date',
  ],
  tr: [
    'randevu', 'takvim', 'tarih', 'gün seç', 'rezervasyon', 'randevu al', 'servis randevusu',
    'ajanda', 'tarih seç', 'uygun gün', 'hangi gün gelebilirim', 'takvim yaprağı', 'ay görünümü',
    'yer ayırt', 'etkinlik tarihi', 'ne zaman gelebilirim', 'boş gününüz var mı', 'yerimi ayırtın',
    'gelmek istiyorum', 'buluşma ayarla', 'haftaya uygun musunuz', 'gün al',
    'günü değiştirmek istiyorum', 'uygun saatleri gör', 'ziyaret planla', 'muayene günü',
    'ayın kaçı', 'duvar takvimi', 'kare sayfada günler', 'termin', 'görüşme planla', 'müsaitlik',
  ],
};
