import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Parcel locker', tr: 'Teslimat dolabı' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['smart locker', 'pickup locker', 'collection point'],
    tr: ['kargo dolabı', 'akıllı dolap', 'teslimat noktası', 'emanet dolabı'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 2, 20, 20), evenRadius(p, 2.4))],
    details: ['M10.4 2V22M2 12H10.4'],
    cutouts: ['M10.4 0V24M0 12H10.4'],
    dots: [
      // The parcel behind the open door; the notch is its tape.
      path(
        [
          [12.9, 12.6],
          [15.2, 12.6, 0],
          [15.2, 14.6, 0],
          [17.2, 14.6, 0],
          [17.2, 12.6, 0],
          [19.4, 12.6],
          [19.4, 19.4],
          [12.9, 19.4],
        ],
        evenRadius(p, 0.7),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'locker', 'lockers', 'package box', 'delivery locker', 'self pickup', 'collect from locker',
    'pick up point', 'enter code to open', 'drop off locker', 'choose a pickup point',
    'nearest locker', 'collect any time', 'twenty four hour pickup', 'automated parcel station',
    'storage lockers', 'luggage locker', 'compartments with doors', 'click and collect locker',
    'i will not be home', 'building mailroom box', 'return drop box',
  ],
  tr: [
    'paket dolabı', 'kilitli dolap teslimat', 'gözlü dolap', 'bölmeli dolap',
    'şifreyle açılan dolap', 'kodu girip paketimi alayım', 'paketimi dolaptan alacağım',
    'dolaptan teslim al', 'otomatik teslim noktası', 'gel al noktası', 'kendim alırım noktadan',
    'evde olmayacağım dolaba bırakın', 'yirmi dört saat teslim alma', 'en yakın dolap', 'nokta seç',
    'teslim noktası seç', 'sitedeki kargo kutusu', 'apartman paket kutusu', 'kargomatik',
    'kutu kutu dolaplar', 'iade bırakma dolabı', 'karekodla açılan göz', 'emanet kasaları',
    'bagaj dolabı', 'soyunma dolabı gibi kutular', 'istediğim saatte alayım',
  ],
};
