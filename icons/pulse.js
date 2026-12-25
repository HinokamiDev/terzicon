import { capInset, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Pulse', tr: 'Nabız' },
  topic: 'Health',
  sectors: ['software', 'health'],
  words: {
    en: ['heartbeat', 'heart rate', 'activity', 'vital signs'],
    tr: ['kalp atışı', 'kalp ritmi', 'hareketlilik', 'sağlık takibi'],
  },
  aliases: { sfSymbols: ['waveform.path.ecg'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [2 + capInset(p), 12.6],
          [6.6, 12.6],
          [9.6, 4],
          [14.4, 20],
          [17.4, 12.6],
          [22 - capInset(p), 12.6],
        ],
        evenRadius(p, 0.8),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'heart beating fast', 'palpitations', 'cardiology', 'blood pressure', 'line going up and down',
    'hospital monitor line', 'beats per minute', 'fitness tracking', 'is the site up',
    'live status', 'performance monitor', 'activity', 'pulse', 'heartbeat', 'heart rate', 'ecg',
    'vital signs', 'waveform', 'health monitor', 'system status', 'uptime', 'activity feed',
    'zigzag line',
  ],
  tr: [
    'kalbim hızlı atıyor', 'çarpıntım var', 'kalp doktoru', 'kardiyoloji', 'tansiyon',
    'inişli çıkışlı çizgi', 'hastanedeki ekran çizgisi', 'dakikada kaç atış', 'bpm',
    'antrenman takibi', 'akıllı saat ölçümü', 'site çalışıyor mu', 'canlı durum',
    'performans takibi', 'formda kalmak', 'nabız', 'kalp atışı', 'nabız çizgisi', 'kalp ritmi',
    'ekg', 'zikzak çizgi', 'sağlık durumu', 'hareketlilik', 'etkinlik akışı', 'sistem durumu',
    'canlılık', 'yaşam bulgusu', 'kalp grafiği', 'aktivite', 'dalga çizgisi',
  ],
};
