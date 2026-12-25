import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Swimsuit', tr: 'Mayo' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['bikini', 'swimwear', 'beachwear', 'one piece'],
    tr: ['plaj giyim', 'deniz kıyafeti', 'yüzme'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5.8, 2, 0.4],
          [8.6, 2, 0.4],
          [9.4, 7],
          [14.6, 7],
          [15.4, 2, 0.4],
          [18.2, 2, 0.4],
          [18.4, 8],
          [16.8, 11.6],
          [19.6, 17.2, 0.6],
          [14, 22],
          [10, 22],
          [4.4, 17.2, 0.6],
          [7.2, 11.6],
          [5.6, 8],
        ],
        evenRadius(p, 1.8),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'swimsuit', 'swimwear', 'bathing suit', 'two piece', 'beachwear', 'pool', 'beach', 'summer',
    'sunbathing', 'swim', 'resort wear', 'what to wear swimming', 'thing you wear in water',
    'tankini', 'burkini', 'swim trunks', 'swimming costume', 'bathers', 'cossie', 'bikini top',
    'swimwear collection', 'tummy control swimsuit', 'trying on swimsuits',
  ],
  tr: [
    'bikini', 'mayo', 'iki parça mayo', 'plaj giyimi', 'deniz giysisi', 'havuz', 'yaz sezonu',
    'kadın mayosu', 'güneşlenme', 'tatil alışverişi', 'denize gireceğim', 'plaj modası', 'mayokini',
    'yazlık', 'havuza ne giyeceğim', 'plaja giderken giyilen', 'suya girerken giyilen',
    'denize girme kıyafeti', 'tatile mayo lazım', 'bikini üstü altı', 'haşema', 'tesettür mayo',
    'yüzücü kıyafeti', 'mayo bikini reyonu', 'plaj koleksiyonu', 'büyük beden mayo',
    'pareo altına giyilen', 'mayo provası',
  ],
};
