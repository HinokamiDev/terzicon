import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Seat belt', tr: 'Emniyet kemeri' },
  topic: 'Vehicles',
  sectors: ['automotive', 'travel'],
  words: {
    en: ['seatbelt', 'buckle up', 'fasten seat belt', 'passenger safety'],
    tr: ['kemer tak', 'kemerini bağla', 'yolcu güvenliği'],
  },
  aliases: { sfSymbols: ['figure.seated.seatbelt'] },
};

export function draw(p) {
  return {
    body: [
      circle(12, 5.8, 3.8),
      path(
        [
          [4, 22, 0.5],
          [4, 16, { radius: 4.8 }],
          [8.4, 11.2],
          [15.6, 11.2],
          [20, 16, { radius: 4.8 }],
          [20, 22, 0.5],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: ['M7.6 11.2L18 22'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'safety belt', 'car belt', 'belt up', 'click it', 'belt warning light', 'belt not fastened',
    'seat belt reminder', 'please fasten your belt', 'diagonal strap', 'strap across the chest',
    'person strapped in a seat', 'three point belt', 'buckle in', 'crash restraint',
    'rear seat belt', 'fasten belt sign', 'safe driving', 'occupant restraint', 'stuck belt',
  ],
  tr: [
    'güvenlik kemeri', 'araba kemeri', 'koltuk kemeri', 'kemer uyarısı', 'kemer takılı değil',
    'kemer ikazı', 'kemer takmayı unutma', 'lütfen bağlanın', 'çapraz kuşak',
    'göğüsten geçen şerit', 'koltukta bağlanan insan', 'kemerli oturan kişi',
    'klik diye takılan şey', 'kemer tokası sesi', 'kemer sıkışmış', 'üç noktalı kemer',
    'arka koltukta kemer', 'kazada koruyan kayış', 'yolculukta bağlan', 'uçakta kemer ışığı',
    'güvenli sürüş', 'kemer zorunluluğu', 'emniyetli yolculuk', 'hava yastığı ve kemer',
    'kemer cezası',
  ],
};
