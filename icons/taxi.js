import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Taxi', tr: 'Taksi' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['cab', 'call a taxi', 'airport transfer'],
    tr: ['taksi çağır', 'ticari taksi', 'havalimanı transferi'],
  },
  aliases: { sfSymbols: ['car.circle'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 19.4, 0.3],
          [2, 13, 0.8],
          [4.6, 11.6, 0.4],
          [6.6, 6],
          [17.4, 6],
          [19.4, 11.6, 0.4],
          [22, 13, 0.8],
          [22, 19.4, 0.3],
        ],
        evenRadius(p, 1.9),
      ),
    ],
    solid: [
      path(rect(8.4, 1.8, 7.2, 2.7), evenRadius(p, 0.8)),
      path(rect(3.2, 18.6, 3.4, 3.4), evenRadius(p, 0.8)),
      path(rect(17.4, 18.6, 3.4, 3.4), evenRadius(p, 0.8)),
    ],
    details: ['M4.4 11.8H19.6'],
    dots: [circle(6.4, 15.6, 1.3), circle(17.6, 15.6, 1.3)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'send me a car', 'how do i get home', 'pick me up', 'car with sign on roof',
    'how much is the ride', 'get from airport to hotel', 'book a transfer', 'minicab', 'chauffeur',
    'private transfer', 'ride hailing', 'taxi driver', 'taxi', 'cab', 'taxicab', 'hail a cab',
    'yellow cab', 'ride', 'taxi stand', 'taxi fare', 'airport transfer', 'driver', 'get a ride',
    'call a taxi',
  ],
  tr: [
    'beni alacak araba', 'havalimanından nasıl gelirim', 'eve nasıl döneceğim', 'gece otobüs yok',
    'araba yolla', 'şoför', 'tepesinde yazısı olan araba', 'vip transfer', 'otelden alınma',
    'karşılama aracı', 'taksici', 'yolculuk ücreti ne kadar', 'transfer ayarla', 'taksi',
    'sarı taksi', 'taksi çağır', 'sarı araba', 'taksimetre', 'taksi durağı', 'şoförlü araç',
    'ticari taksi', 'havalimanı transferi', 'beni götür', 'yolcu taşıma', 'araç çağır',
    'taksiyle gel', 'taksi ücreti',
  ],
};
