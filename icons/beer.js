import { evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Beer', tr: 'Bira' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['beer mug', 'pint', 'draft beer', 'brewery', 'pub'],
    tr: ['bira bardağı', 'fıçı bira', 'birahane', 'bira kupası'],
  },
};

export function draw(p) {
  const w = p.weight;
  const top = 10;
  return {
    body: [
      `M4.4 ${top}A3.2 3.2 0 0 1 5 3.9A4 4 0 0 1 11.6 3.4A3.4 3.4 0 0 1 15.4 ${top}z`,
      path(
        [
          [3.4, round(top - w), 0],
          [16.6, round(top - w), 0],
          [16.6, 22],
          [3.4, 22],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    lines: [
      line(
        [
          [16, 12.6],
          [round(22 - w / 2), 12.6],
          [round(22 - w / 2), 18.6],
          [16, 18.6],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    details: [`M2 ${round(top - w / 2)}H18`, ...(p.simple ? [] : ['M8 13.6V18.4M12 13.6V18.4'])],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'beer glass', 'alcohol', 'ale', 'lager', 'grab a drink', 'booze', 'cheers', 'happy hour',
    'mug with foam', 'frothy drink', 'craft beer', 'tap room', 'beer garden', 'stout',
    'drinks after work', 'on tap', 'alcoholic drinks', 'over 18 only', 'bar', 'brewski', 'cold one',
    'oktoberfest', 'beer bottle', 'hops and malt', 'wheat beer', 'watch the game drink', 'ipa',
    'taproom', 'stein', 'pub night', 'non alcoholic beer',
  ],
  tr: [
    'köpüklü bardak', 'kupa bira', 'alkollü içecek', 'pub', 'bar', 'bir şeyler içmek', 'içki',
    'soğuk bira', 'bira fabrikası', 'akşam içmeye', 'içki içmek', 'şerefe', 'kulplu bardak',
    'mutlu saatler', 'craft bira', 'bira bahçesi', 'alkol', 'iş çıkışı bira', 'köpüğü taşan bardak',
    'bira çeşitleri', 'arpa suyu', 'biracı', 'meyhane', 'bi bira içelim', 'tekel', 'otuz üçlük',
    'maç izlerken bira', 'köpüğü bol', 'bir fıçı', 'çerez bira', 'şişe bira', 'alkolsüz bira',
    'on sekiz yaş üstü', 'canlı müzikli mekan', 'malt ve şerbetçi otu',
  ],
};
