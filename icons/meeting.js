import { capInset, circle, ground, path, round } from '#draw';

export const about = {
  name: { en: 'Meeting', tr: 'Toplantı' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['board meeting', 'conference room', 'team meeting', 'committee'],
    tr: ['toplantı odası', 'yönetim kurulu', 'ekip toplantısı', 'kurul'],
  },
};

export function draw(p) {
  const side = (x) =>
    path(
      [
        [x - 2.6, 12.8, 0],
        [x - 2.6, 9.8, { radius: 2 }],
        [x + 2.6, 9.8, { radius: 2 }],
        [x + 2.6, 12.8, 0],
      ],
      p,
    );
  return {
    body: [
      circle(12, 5, 3),
      path(
        [
          [7.6, 15.4, 0],
          [7.6, 9.2, { radius: 3.4 }],
          [16.4, 9.2, { radius: 3.4 }],
          [16.4, 15.4, 0],
        ],
        p,
      ),
    ],
    solid: [circle(4.4, 6.6, 2.1), circle(19.6, 6.6, 2.1), side(4.6 - 0.2), side(19.6)],
    lines: [
      ground(p, 2, 22, 14 + p.weight),
      `M5.6 15V${round(22 - capInset(p))}M18.4 15V${round(22 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'meeting room', 'boardroom', 'schedule a meeting', 'join the meeting', 'people around a table',
    'let us sit down together', 'discussion', 'negotiation', 'council', 'general assembly',
    'round table', 'advisory board', 'board of directors', 'weekly sync', 'standup', 'briefing',
    'conference table', 'huddle', 'workshop session', 'book a meeting room', 'management team',
  ],
  tr: [
    'toplantımız var', 'toplantıya katıl', 'toplantı ayarla', 'toplantı planla', 'görüşme odası',
    'masa etrafında oturan kişiler', 'masanın çevresinde insanlar', 'ekipçe konuşalım',
    'bir araya gelelim', 'istişare', 'müzakere', 'meclis', 'heyet', 'encümen', 'genel kurul',
    'yuvarlak masa', 'seminer odası', 'müşteri görüşmesi masada', 'salon kiralama toplantı',
    'haftalık toplantı', 'kurum yönetimi', 'yönetim ekibi', 'danışma kurulu',
    'miting değil toplantı', 'brifing', 'oturum', 'karar alma masası',
  ],
};
