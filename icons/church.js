import { capInset, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Church', tr: 'Kilise' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['chapel', 'cathedral', 'place of worship', 'parish'],
    tr: ['katedral', 'şapel', 'ibadethane', 'çan kulesi'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [12, 6.8, 0.4],
          [17, 11, 0.4],
          [17, 14.6, 0],
          [22, 17, 0.6],
          [22, 22, 0.4],
          [2, 22, 0.4],
          [2, 17, 0.6],
          [7, 14.6, 0],
          [7, 11, 0.4],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    dots: ['M10 22V18.6A2 2 0 0 1 14 18.6V22z', ...(p.simple ? [] : [circle(12, 12.8, 1.3)])],
    lines: [
      `M12 7.6V${round(1.6 + capInset(p))}M${round(8.8 + capInset(p))} 4.2H${round(15.2 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'church', 'christian', 'christianity', 'building with a cross', 'religion', 'mass', 'steeple',
    'wedding venue', 'sunday service', 'bell tower', 'church wedding', 'baptism', 'easter service',
    'old church', 'priest', 'pray', 'church bells', 'gods house', 'basilica', 'monastery', 'abbey',
    'christmas mass', 'confession', 'where the priest preaches', 'catholic', 'orthodox',
    'get married in chapel', 'sunday worship times', 'nun',
  ],
  tr: [
    'kilise', 'haçlı bina', 'hristiyanlık', 'ibadet yeri', 'din', 'kilise düğünü', 'ayin',
    'pazar ayini', 'dini yapı', 'tarihi kilise', 'vaftiz', 'papaz', 'çan sesi',
    'üstünde haç olan bina', 'kilise ziyareti', 'paskalya ayini', 'eski kilise',
    'papazın olduğu yer', 'hristiyanların ibadet yeri', 'gayrimüslim ibadethanesi', 'bazilika',
    'manastır', 'patrikhane', 'noel ayini', 'nikah kıyılan kilise', 'günah çıkarmak',
    'mum yakıp dilek dilemek', 'rahibe', 'sivri çatılı haçlı yapı', 'inanç turizmi',
    'ortodoks kilisesi', 'katolik',
  ],
};
