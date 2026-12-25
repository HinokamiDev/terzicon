import { circle } from '#draw';

export const about = {
  name: { en: 'Live', tr: 'Canlı yayın' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: {
    en: ['live stream', 'broadcast', 'on air', 'streaming now'],
    tr: ['yayındayız', 'şu an canlı', 'radyo yayını', 'vericiden yayın'],
  },
  aliases: { sfSymbols: ['dot.radiowaves.left.and.right'] },
};

export function draw() {
  return {
    solid: [circle(12, 12, 2.4)],
    lines: [
      'M8 7.6A6 6 0 0 0 8 16.4M16 7.6A6 6 0 0 1 16 16.4',
      'M6 4.6A10 10 0 0 0 6 19.4M18 4.6A10 10 0 0 1 18 19.4',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'live now', 'livestream', 'broadcasting', 'watch live', 'join live', 'go live', 'live event',
    'live match', 'real time', 'happening now', 'radio', 'radio signal', 'transmitter',
    'waves from a dot', 'antenna', 'signal', 'webcast', 'live shopping', 'stream', 'streamer',
  ],
  tr: [
    'canlı izle', 'canlı yayına katıl', 'yayına gir', 'yayın aç', 'canlı bağlantı', 'anlık yayın',
    'şu anda yayında', 'yayında', 'eş zamanlı', 'naklen yayın', 'naklen', 'maçı canlı izle',
    'canlı maç', 'radyo dinle', 'radyo', 'sinyal dalgaları', 'anten dalgaları',
    'noktadan çıkan dalgalar', 'canlı etkinlik', 'web semineri', 'kaçırmadan izle',
    'şu an ne oluyor', 'canlı destek yayını', 'yayın başladı', 'yayıncı', 'canlı alışveriş',
  ],
};
