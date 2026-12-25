import { capInset, circle, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Alarm clock', tr: 'Alarm' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['wake up', 'set alarm', 'alarm'],
    tr: ['çalar saat', 'uyandır', 'alarm kur', 'haber ver'],
  },
  aliases: { sfSymbols: ['alarm'] },
};

export function draw(p) {
  return {
    body: [circle(12, 13, 8)],
    details: [
      line(
        [
          [12, 8.6],
          [12, 13.4],
          [15, 15],
        ],
        noRadius(p),
      ),
    ],
    lines: [
      `M${round(2 + capInset(p) * 0.7)} 6.6L6.2 3M${round(22 - capInset(p) * 0.7)} 6.6L17.8 3`,
      'M6.8 19.2L4.8 21.4M17.2 19.2L19.2 21.4',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cant wake up', 'overslept', 'running late', 'clock with two bells', 'bedside clock',
    'shaking clock', 'get me up at seven', 'snooze', 'wake up call', 'tell me when its time',
    'remind me at', 'dont let me oversleep', 'alarm clock', 'set alarm', 'wake up', 'wake me',
    'ringing clock', 'ring', 'reminder', 'timer', 'morning', 'time to get up', 'buzzer',
  ],
  tr: [
    'sabah kalkamıyorum', 'geç kalıyorum', 'beni saat yedide kaldır', 'uyuyakaldım', 'başucu saati',
    'masa saati', 'iki kulaklı saat', 'titreyen saat', 'kurmalı saat', 'zamanı gelince söyle',
    'ilaç saatimi hatırlat', 'indirim başlayınca haber ver', 'ertele', 'uyandırma servisi',
    'vaktinde uyar', 'alarm', 'çalar saat', 'alarm kur', 'uyandır beni', 'sabah uyanmak',
    'zil çalan saat', 'uyarı saati', 'hatırlat', 'zamanlayıcı', 'iki zilli saat', 'uyanma vakti',
    'erken kalkmak', 'uyku', 'vakit geldi', 'saat kur',
  ],
};
