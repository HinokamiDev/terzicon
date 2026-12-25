import { capInset, ground, round } from '#draw';

export const about = {
  name: { en: 'Hotel', tr: 'Otel' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['reception bell', 'front desk', 'accommodation', 'stay', 'concierge'],
    tr: ['resepsiyon', 'resepsiyon zili', 'konaklama', 'rezervasyon', 'garson çağır'],
  },
};

/** A reception bell. */
export function draw(p) {
  return {
    body: ['M3 17.4A9 9 0 0 1 21 17.4z'],
    lines: [
      ground(p, 2, 22, 21.6),
      'M12 8.2V5',
      `M${round(9 + capInset(p))} ${round(3 + p.weight / 2)}H${round(15 - capInset(p))}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'any rooms available', 'where to sleep tonight', 'ring for service', 'service bell',
    'bell on the counter', 'room service', 'check in time', 'all inclusive', 'book a stay',
    'bed and breakfast', 'call the staff', 'front office', 'hotel', 'hostel', 'inn', 'lodging',
    'accommodation', 'place to stay', 'resort', 'book a room', 'hotel building', 'guesthouse',
    'nearby hotels',
  ],
  tr: [
    'bu gece nerede yatacağım', 'boş oda var mı', 'oda fiyatları', 'oda servisi', 'masadaki zil',
    'basınca çınlayan zil', 'çan şeklinde zil', 'kimse yok mu', 'görevli çağır',
    'giriş çıkış saatleri', 'otele giriş', 'her şey dahil', 'tatil köyü', 'danışma masası',
    'karşılama', 'otel', 'konaklama', 'kalacak yer', 'pansiyon', 'motel', 'otel binası', 'tatil',
    'rezervasyon yaptır', 'nerede kalacağım', 'otel ara', 'yurt', 'misafirhane',
    'yakındaki oteller', 'h harfli bina',
  ],
};
