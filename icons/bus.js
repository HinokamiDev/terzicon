import { circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Bus', tr: 'Otobüs' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['coach', 'public transport', 'shuttle'],
    tr: ['toplu taşıma', 'servis aracı', 'otobüs seferi', 'halk otobüsü'],
  },
  aliases: { sfSymbols: ['bus'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 4],
          [22, 4],
          [22, 18.4],
          [2, 18.4],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    gap: [circle(7.4, 18.4, 4), circle(16.6, 18.4, 4)],
    details: p.simple ? ['M2 11.2H22M12 4V11.2'] : ['M2 11.2H22M8.6 4V11.2M15.4 4V11.2'],
    lines: [7.4, 16.6].map((x) => circle(x, 18.8, round(3 - p.weight / 2))),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'getting there without a car', 'when does the bus leave', 'long vehicle with many seats',
    'bus station', 'bus terminal', 'choose bus seat', 'free shuttle', 'tour bus', 'intercity bus',
    'commute', 'double decker', 'which bus goes there', 'bus', 'coach', 'public transport',
    'public transit', 'bus stop', 'city bus', 'school bus', 'shuttle bus', 'bus ticket',
    'getting here by bus', 'bus schedule', 'minibus',
  ],
  tr: [
    'arabam yok nasıl gelirim', 'otobüsle gitmek istiyorum', 'otobüs ne zaman kalkıyor', 'otogar',
    'terminal', 'muavin', 'yolcu taşıyan uzun araç', 'çok koltuklu araç', 'koltuk seçimi',
    'okul servisi', 'tur otobüsü', 'ücretsiz servis var mı', 'körüklü otobüs', 'metrobüs', 'ulaşım',
    'otobüs', 'minibüs', 'servis aracı', 'toplu taşıma', 'belediye otobüsü',
    'şehirler arası otobüs', 'otobüs durağı', 'otobüsle nasıl gelirim', 'otobüs saatleri', 'dolmuş',
    'midibüs', 'otobüs bileti', 'durak', 'hangi otobüs geçiyor', 'personel servisi', 'shuttle',
  ],
};
