import { evenRadius, path, rect, rotatePoints } from '#draw';

export const about = {
  name: { en: 'Lighter', tr: 'Çakmak' },
  topic: 'Home and electronics',
  sectors: ['home', 'travel'],
  words: {
    en: ['cigarette lighter', 'gas lighter', 'pocket lighter'],
    tr: ['gazlı çakmak', 'cep çakmağı', 'tek kullanımlık çakmak'],
  },
};

/** Case with the lid flipped open; the lid keeps it apart from a candle. */
export function draw(p) {
  const lid = rotatePoints(
    [
      [14, 11.4],
      [14, 1.4],
      [19, 1.4],
      [19, 11.4],
    ],
    24,
    14,
    11.4,
  );
  return {
    body: [path(rect(2.6, 11.2, 11.8, 10.8), evenRadius(p, 1.4))],
    details: p.simple ? null : ['M3 16.2H14'],
    solid: [
      'M7.7 1.6C8.1 3.4 10.6 4.1 10.6 6.2A2.9 2.9 0 0 1 4.8 6.2C4.8 4.6 7.3 3.6 7.7 1.6z',
      path(rect(5, 10.2, 5.4, 2.6, 0.4), evenRadius(p, 0.4)),
      path(lid, evenRadius(p, 1.2)),
    ],
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lighter', 'got a light', 'light the candle', 'light a cigarette', 'refill lighter',
    'windproof lighter', 'spark wheel', 'lighter fluid', 'disposable lighter', 'light the stove',
    'set on fire', 'light the barbecue', 'flammable item', 'not allowed on plane', 'make fire',
    'small flame in hand', 'light a candle', 'flick to start flame', 'refillable gas',
    'fire starter', 'ignite',
  ],
  tr: [
    'çakmak', 'çakmak taşı', 'ateşin var mı', 'mumu yak', 'sigara yakmak', 'çakmak doldurma',
    'rüzgar çakmağı', 'ateş yakmak', 'çakmak gazı', 'ocağı yak', 'mangalı yak',
    'uçağa alınmayan eşya', 'tütüncü', 'yanıcı madde', 'çakmağın gazı bitti', 'kıvılcım',
    'alev çıkaran küçük kutu', 'parmakla çakılan', 'çakmak çakmak', 'mum yakmak', 'ateş yakan',
    'mangal yakmak', 'çakıp yakmak', 'cebe giren ateş', 'benzinli çakmak', 'gazı bitmiş',
    'ocak yakmak',
  ],
};
