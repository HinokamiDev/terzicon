import { evenRadius, path, rect, wheels } from '#draw';

export const about = {
  name: { en: 'Off-road vehicle', tr: 'Arazi aracı' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: [
      'off road',
      'off-roader',
      'suv',
      'jeep',
      '4x4',
      'four by four',
      'off road vehicle',
      'body type',
    ],
    tr: ['dört çarpı dört', 'cip', 'jip', 'arazi lastiği', 'yüksek araç', 'araç tipi'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4.8, 5.4],
          [15.6, 5.4],
          [18.6, 10.8, 0.6],
          [22, 12],
          [22, 18.4],
          [4.8, 18.4],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    ...wheels(
      p,
      [
        [8.8, 18],
        [17.8, 18],
      ],
      3.6,
    ),
    details: ['M4.8 10.9H18.6', ...(p.simple ? [] : ['M11.4 5.4V10.9'])],
    solid: [
      path(rect(2, 8.8, 2, 6.4), evenRadius(p, 0.8)),
      path(rect(6.2, 2.6, 8, 1.6), evenRadius(p, 0.6)),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'off roader', 'off road car', 'all terrain vehicle', 'sport utility vehicle', 'rugged car',
    'big wheels car', 'high clearance vehicle', 'boxy tall car', 'adventure vehicle',
    'safari vehicle', 'dirt road car', 'mud driving', 'overlanding', 'camping car for trails',
    'crossover', 'suv models', 'trail rig', 'mountain driving vehicle', 'tall car',
  ],
  tr: [
    'arazi aracı', 'arazi taşıtı', 'arazi arabası', 'dağ bayır arabası', 'yerden yüksek araba',
    'büyük tekerlekli araba', 'iri lastikli araba', 'kutu gibi yüksek araba',
    'engebeli yola uygun araç', 'toprak yolda giden araç', 'çamurda gidebilen araba',
    'köy yoluna araba', 'karda çıkabilen araç', 'kamp için araba', 'doğaya çıkılan araç',
    'off road', 'arazi modelleri', 'suv modelleri', 'yüksek sürüşlü araç', 'sağlam yapılı araba',
    'stepnesi arkada araba', 'safari aracı', 'macera aracı', 'yüksek tabanlı otomobil',
    'arazi araçları kategorisi',
  ],
};
