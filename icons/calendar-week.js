import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Calendar week', tr: 'Hafta takvimi' },
  topic: 'Time and documents',
  sectors: ['software', 'education'],
  words: {
    en: ['week view', 'weekly view', 'this week', 'weekly calendar'],
    tr: ['haftalık görünüm', 'bu hafta', 'haftalık takvim', 'haftalık plan'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const top = 2 + (p.roundCaps ? half : 0);
  const bottom = p.roundCaps ? 4.6 : 5;
  const days = p.simple ? [] : [7.2, 10.4, 13.6, 16.8];
  return {
    // The calendar of `appointment` with a whole row marked instead of one day.
    body: [
      path(
        [
          [2.5, 4],
          [21.5, 4],
          [21.5, 10, 0],
          [2.5, 10, 0],
        ],
        p,
      ),
    ],
    lines: [
      path(rect(2.5 + half, 4 + half, 19 - p.weight, 18 - p.weight), p),
      `M7.5 ${top}V${bottom}M16.5 ${top}V${bottom}`,
    ],
    solid: [
      ...days.map((x) => circle(x, 12.6, 1)),
      path(p.simple ? rect(6.2, 13.2, 11.6, 4, 0.4) : rect(6, 15, 12, 3.4, 0.4), p),
    ],
  };
}

export const options = { maxWeight: 2.1, tintOutline: (shape) => [shape.lines[0]] };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'weekly schedule', 'week planner', 'next week', 'one row of the calendar', 'whole week',
    'seven days', 'weekly plan', 'my week', 'weekly timetable', 'switch to week', 'week number',
    'work week', 'weekly report period', 'plan the week', 'pick a week', 'last 7 days',
    'monday to sunday', 'highlighted row in calendar', 'change to weekly', 'weekly shifts',
    'weekly appointments', 'days of the week', 'weekly meal plan', 'agenda for the week',
    'month week day switch', 'upcoming seven days',
  ],
  tr: [
    'haftayı göster', 'haftaya bak', 'haftalık program', 'haftalık çizelge', 'gelecek hafta',
    'önümüzdeki hafta', 'yedi gün', 'bütün hafta', 'hafta seç', 'çalışma haftası', 'kaçıncı hafta',
    'haftalık ders programı', 'geçen hafta', 'hafta görünümü', 'haftamı planla', 'son 7 gün',
    'takvimde bir satır dolu', 'pazartesiden pazara', 'takvimde yedi günü göster',
    'ajandayı haftaya çevir', 'ay yerine hafta göster', 'haftalık vardiya', 'haftalık menü',
    'haftalık rapor dönemi', 'haftanın günleri', 'haftalık izin planı', 'hafta hafta gör',
    'haftalık randevular', 'tek satırlı takvim', 'haftalık antrenman planı',
  ],
};
