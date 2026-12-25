import { capInset, evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Ship', tr: 'Gemi' },
  topic: 'Travel',
  sectors: ['logistics', 'travel'],
  words: {
    en: ['ferry', 'boat', 'cruise', 'sea freight'],
    tr: ['feribot', 'vapur', 'tekne turu', 'deniz yolu', 'kruvaziyer'],
  },
  aliases: { sfSymbols: ['ferry'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.6, 12.6, 0.6],
          [12, 9.4, 0.4],
          [21.4, 12.6, 0.6],
          [18.8, 18.4, 0.8],
          [5.2, 18.4, 0.8],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: ['M12 9.4V18.4'],
    lines: [
      line(
        [
          [6.4, 11.2],
          [6.4, 5 + p.weight / 2],
          [17.6, 5 + p.weight / 2],
          [17.6, 11.2],
        ],
        evenRadius(p, 1.4),
      ),
      `M12 5V${round(2 + capInset(p))}`,
      `M${round(2 + capInset(p))} 21C4 21 4.4 20 6.2 20.4M${round(22 - capInset(p))} 21C20 21 19.6 20 17.8 20.4M9.4 21H14.6`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'floats on water', 'travel by sea', 'container ship', 'ocean freight', 'yacht', 'boat trip',
    'boat rental', 'captain', 'ferry ticket', 'get to the island', 'island ferry', 'cruise holiday',
    'ship', 'boat', 'cruise', 'cruise ship', 'ferry', 'vessel', 'liner', 'sea travel', 'maritime',
    'shipping by sea', 'ocean voyage', 'sail', 'ferryboat', 'car ferry', 'boat ride',
    'passenger ship', 'pier', 'sea transport', 'crossing', 'ferry schedule', 'water transit',
  ],
  tr: [
    'deniz üstünde giden', 'suda yüzen araç', 'denizden gelecek kargo', 'deniz kargosu',
    'konteyner gemisi', 'tekne kiralama', 'mavi yolculuk', 'yat', 'yelkenli', 'denizde tatil',
    'kaptan', 'dümen', 'adalara nasıl giderim', 'ithal ürün', 'gemi', 'yolcu gemisi', 'vapur',
    'feribot', 'gemi turu', 'kruvaziyer', 'deniz yolculuğu', 'deniz taşımacılığı', 'deniz yolu',
    'büyük tekne', 'yük gemisi', 'liman', 'denizcilik', 'feribot bileti', 'adaya gitmek', 'port',
    'arabalı vapur', 'arabalı feribot', 'deniz otobüsü', 'iskele', 'deniz ulaşımı',
    'karşıya geçmek', 'vapur saatleri', 'gemi yolculuğu', 'ada vapuru', 'sefer', 'boğaz hattı',
  ],
};
