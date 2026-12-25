import { line, path, rect } from '#draw';

export const about = {
  name: { en: 'Headphones', tr: 'Kulaklık' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['headphone', 'earphones'],
    tr: ['kulaklık seti', 'bluetooth kulaklık', 'müzik kulaklığı'],
  },
  aliases: { sfSymbols: ['headphones'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(2, 13, 5.4, 8), p), path(rect(16.6, 13, 5.4, 8), p)],
    lines: [
      line(
        [
          [2 + half, 15],
          [2 + half, 2 + half, { radius: 10 - half }],
          [22 - half, 2 + half, { radius: 10 - half }],
          [22 - half, 15],
        ],
        p,
      ),
    ],
  };
}

export const options = { accent: 'rest', maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'headphones', 'headset', 'earphones', 'earbuds', 'wireless headphones', 'bluetooth headset',
    'over ear', 'audio accessory', 'listen privately', 'earbud', 'gaming headset', 'head phones',
    'wear on ears', 'noise cancelling', 'listen on the bus', 'call center agent',
    'customer support agent', 'audio guide', 'cans', 'over the head', 'in ear',
    'listen without bothering others', 'music while running',
  ],
  tr: [
    'kulaklık', 'kulak üstü kulaklık', 'kablosuz kulaklık', 'bluetooth kulaklık', 'kulaklık seti',
    'müzik kulaklığı', 'kulakta dinle', 'başlık kulaklık', 'kulaklık modelleri',
    'kulak içi kulaklık', 'mikrofonlu kulaklık', 'oyuncu kulaklığı', 'ses aksesuarı',
    'kulaklığımı takayım', 'yanımdakiler duymasın', 'otobüste müzik dinlerken', 'kulağa takılan',
    'gürültü engelleyen', 'kablosu dolaşan', 'çağrı merkezi', 'müşteri temsilcisi',
    'baştan geçen iki yuvarlak', 'telefonla kulaktan konuş', 'kulaklık al', 'tek kulak',
    'ses cihazları', 'stüdyo dinleme', 'koşarken müzik', 'kulaklıktan ses gelmiyor', 'sesli rehber',
  ],
};
