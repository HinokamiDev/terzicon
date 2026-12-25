import { evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Honey', tr: 'Bal' },
  topic: 'Food and drink',
  sectors: ['cosmetics', 'food'],
  words: { en: ['honeycomb', 'bee', 'hexagon'], tr: ['petek', 'arı', 'süzme bal', 'altıgen'] },
};

export function draw(p) {
  return {
    body: [
      [7, 6.8],
      [17, 6.8],
      [12, 15.2],
    ].map(([x, y]) =>
      path(
        [0, 1, 2, 3, 4, 5].map((i) => {
          const t = ((i * 60 - 90) * Math.PI) / 180;
          return [round(x + 4.9 * Math.cos(t)), round(y + 4.9 * Math.sin(t)), 0.5];
        }),
        evenRadius(p, 1),
      ),
    ),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'honey', 'honey pot', 'honey jar', 'honeypot', 'sweetener', 'natural food', 'breakfast',
    'bee product', 'organic honey', 'jar', 'nectar', 'honey dipper', 'sore throat remedy',
    'beekeeper', 'beehive', 'sticky golden', 'manuka', 'spread on toast', 'sweet and sticky',
    'raw honey', 'winnie loves it', 'tea sweetener', 'beeswax', 'dripping from a spoon',
  ],
  tr: [
    'bal', 'bal kabı', 'bal kavanozu', 'bal küpü', 'süzme bal', 'organik bal', 'kahvaltılık',
    'tatlandırıcı', 'arı ürünü', 'ayıcığın balı', 'bal kaşığı', 'doğal gıda', 'çam balı',
    'yöresel ürün', 'boğazım ağrıyor bal', 'anzer balı', 'balcı', 'kovandan çıkan',
    'şekersiz tatlandırıcı', 'ekmeğe sürülen tatlı', 'kaymaklı bal', 'akasya balı',
    'altın sarısı yapışkan', 'şurup kıvamında', 'kestane balı', 'kaşıktan süzülen',
    'gerçek bal mı sahte mi', 'petekli bal', 'winnie gibi bal küpü',
  ],
};
