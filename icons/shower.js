import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Shower', tr: 'Duş' },
  topic: 'Home and electronics',
  sectors: ['home', 'travel'],
  words: {
    en: ['bathroom', 'shower head', 'wash'],
    tr: ['banyo', 'duş başlığı', 'duşlu oda', 'yıkan'],
  },
  aliases: { sfSymbols: ['shower'] },
};

export function draw(p) {
  return {
    body: ['M6.4 13A5.8 5.8 0 0 1 18 13z'],
    lines: [
      `M${round(3 + p.weight / 2)} ${round(22 - capInset(p))}V6.2A${round(4.6 - p.weight / 4)} ${round(4.2 - p.weight / 4)} 0 0 1 12.2 6.2V7.6`,
      'M8.4 16V17.6M12.2 16V17.6M16 16V17.6',
      ...(p.simple ? [] : ['M10.3 20V21.4M14.1 20V21.4']),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'take a shower', 'showers', 'shower cabin', 'shower cubicle', 'water coming down',
    'water from above', 'rain shower', 'private bathroom', 'ensuite', 'hot water', 'get clean',
    'bathe', 'body wash', 'shower gel', 'shower room', 'wash myself', 'walk in shower',
    'showers available', 'shared bathroom', 'freshen up',
  ],
  tr: [
    'duş al', 'duş almak istiyorum', 'yıkanmak', 'yıkanmak istiyorum', 'su damlayan başlık',
    'tepeden akan su', 'fıskiye', 'banyo yap', 'sıcak su var mı', 'odada duş var mı', 'özel banyo',
    'duşakabin', 'duş kabini', 'duş teknesi', 'banyo ürünleri', 'duş jeli', 'şampuan', 'el duşu',
    'tepe duşu', 'terledim yıkanacağım', 'spor sonrası duş', 'plaj duşu', 'ortak banyo', 'duş seti',
    'banyo yenileme', 'sabah duşu',
  ],
};
