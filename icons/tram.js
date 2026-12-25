import { capInset, circle, evenRadius, line, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Tram', tr: 'Tramvay' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['streetcar', 'trolley', 'tramway', 'light rail'],
    tr: ['tramvay hattı', 'hafif raylı', 'cadde treni', 'şehir treni'],
  },
};

export function draw(p) {
  const wire = round(2 + p.weight / 2);
  const foot = round(22 - (p.roundCaps ? p.weight / 2 : p.weight * 0.3));
  return {
    body: [path(rect(5, 8, 14, 11), evenRadius(p, 2.8))],
    details: ['M5 13.6H19'],
    dots: [circle(12, 16.3, 1.2)],
    lines: [
      // The overhead wire and the pantograph that touches it.
      `M${round(2 + capInset(p))} ${wire}H${round(22 - capInset(p))}`,
      line(
        [
          [8.2, wire],
          [12, 8.4],
          [15.8, wire],
        ],
        noRadius(p),
      ),
      `M8 18.6L6.2 ${foot}M16 18.6L17.8 ${foot}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tram', 'public transport', 'tram stop', 'city transport', 'commute', 'tram line', 'tram car',
    'rail transport', 'rail transit', 'overhead wire', 'electric street train',
    'train in the street', 'city train', 'get there by tram', 'tram ticket', 'nostalgic tram',
    'urban rail', 'streetcar stop', 'melbourne tram', 'rails in the road', 'trolley car',
    'lisbon yellow tram', 'street railway', 'hop on a tram', 'next tram', 'tram delay',
    'pole on the roof', 'get around town', 'tram pass', 'nearest tram station',
  ],
  tr: [
    'tramvay', 'raylı sistem', 'şehir içi ulaşım', 'toplu taşıma', 'nostaljik tramvay',
    'tramvay durağı', 'vatman', 'tramvay vagonu', 'tramvaya binmek', 'tramvayla nasıl gelirim',
    'hafif raylı sistem', 'raylı ulaşım', 'hızlı tramvay', 'cadde ortasından giden tren',
    'elektrikli raylı taşıt', 'telden elektrik alan', 'tramvay saatleri', 'tramvay bileti',
    'tarihi tramvay', 'tranvay', 't1 hattı', 'kabataş bağcılar', 'istiklaldeki kırmızı tren',
    'sultanahmete nasıl giderim', 'akbil basılan', 'yolun içinden giden raylı araç',
    'zil çalan tren', 'eskişehirin tramvayı', 'tramvay kaçta geliyor', 'tramvay arızalandı',
    'raylı toplu ulaşım', 'şehir içinde ray', 'moda tramvayı', 'tepesinden elektrikli',
  ],
};
