import { capInset, evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Vibrate', tr: 'Titreşim' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'software'],
  words: {
    en: ['vibration', 'vibrate mode', 'phone vibrating', 'haptics'],
    tr: ['titreşim modu', 'titreşimli telefon', 'titreme'],
  },
};

export function draw(p) {
  const zigzag = [
    [5.4, 6.8],
    [3.2, 9.4],
    [5.4, 12],
    [3.2, 14.6],
    [5.4, 17.2],
  ];
  const soft = evenRadius(p, 0.6);
  return {
    body: [path(rect(8, 2, 8, 20), evenRadius(p, 2))],
    details: p.simple ? null : [`M${round(10.6 + capInset(p))} 17.8H${round(13.4 - capInset(p))}`],
    lines: [
      line(zigzag, soft),
      line(
        zigzag.map(([x, y]) => [round(24 - x), y]),
        soft,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'silent mode', 'vibrate only', 'phone is buzzing', 'buzz', 'ring and vibrate',
    'phone on silent', 'haptic feedback', 'shaking phone', 'shake the phone', 'no ringtone',
    'meeting mode', 'phone in my pocket', 'vibrate on ring', 'incoming alert', 'buzzing',
    'touch feedback', 'silent but buzzing', 'phone with waves', 'turn on buzzing', 'ringer off',
    'rumble', 'phone buzzes in pocket', 'tactile feedback', 'wavy lines beside phone',
    'buzzes without sound',
  ],
  tr: [
    'telefonu titreşime al', 'titreşimde', 'telefon titriyor', 'sessize al', 'sessiz mod',
    'zil çalmasın', 'sadece titresin', 'toplantı modu', 'titreyen telefon', 'dokunma hissi',
    'telefonu salla', 'cebimde titredi', 'çalarken titret', 'titreşim ayarı', 'titreşimi kapat',
    'zır zır titriyor', 'titreşimli uyarı', 'sessizde titresin', 'sallanan telefon',
    'yanında dalgalar olan telefon', 'sesi kapat titret', 'zır zır eden telefon', 'titreşimi aç',
    'titretmek', 'sesi kısık', 'bildirim titreşimi', 'dokunma geri bildirimi',
    'iki yanında dalga telefon', 'ses yerine titreşim', 'zangır zangır',
  ],
};
