import { capInset, evenRadius, line, wheels } from '#draw';

export const about = {
  name: { en: 'Kick scooter', tr: 'Skuter' },
  topic: 'Travel',
  sectors: ['baby', 'automotive', 'travel'],
  words: {
    en: ['e scooter', 'push scooter', 'shared ride'],
    tr: ['elektrikli skuter', 'martı', 'ayakla itmeli', 'paylaşımlı araç'],
  },
};

export function draw(p) {
  return {
    lines: [
      ...wheels(
        p,
        [
          [4.8, 19.2],
          [19.2, 19.2],
        ],
        2.8,
      ).lines,
      line(
        [
          [13 + capInset(p), 3],
          [16.4, 3],
          [18.8, 16.4],
        ],
        evenRadius(p, 1),
      ),
      'M7.6 18.4H13.4C15.4 18.4 16 16 17.8 13.2',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'kick scooter', 'electric scooter', 'scooter rental', 'stand up scooter',
    'two wheels and handlebar', 'rent a ride', 'unlock scooter', 'find a scooter nearby',
    'micromobility', 'last mile', 'scan and ride', 'pay per minute', 'kids scooter',
    'folding scooter', 'scooter parking', 'short trip in town', 'skateboard with handle',
    'charge my scooter', 'start ride', 'trotinette',
  ],
  tr: [
    'scooter kiralama', 'trotinet', 'elektrikli trotinet', 'ayakta sürülen iki teker',
    'gidonlu tahta', 'şarjlı scooter', 'kiralık skuter', 'skuter kilidi aç',
    'yakındaki skuteri bul', 'kısa mesafe ulaşım', 'mikromobilite', 'kaykay gibi direksiyonlu',
    'çocuk scooter', 'iki tekerli ayakta', 'skuter park yeri', 'sürüşü başlat', 'qr okut sür',
    'şehir içi kiralık', 'dakikalık kiralama', 'yürümek yerine', 'skuterle geldim', 'skuter şarj',
    'elektrikli küçük araç', 'katlanır scooter', 'ayağınla it git',
  ],
};
