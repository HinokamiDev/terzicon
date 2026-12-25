import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Ice skate', tr: 'Buz pateni' },
  topic: 'Games and culture',
  sectors: ['travel', 'health', 'books'],
  words: {
    en: ['ice skating', 'figure skating', 'skates', 'skating rink'],
    tr: ['paten', 'patinaj', 'buz pisti'],
  },
};

export function draw(p) {
  const y = round(22 - p.weight / 2);
  return {
    body: [
      path(
        [
          [4, 2],
          [12.4, 2],
          [12.8, 7.8, 1.4],
          [18.6, 9.6],
          [20.6, 15.4],
          [4, 15.4],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: p.simple ? ['M9 7.4H13'] : ['M9 5.4H13M9 9H13.6'],
    lines: [
      `M${round(2 + capInset(p))} ${y}H19C20.6 ${y} 21.4 20 ${round(22 - p.weight / 2)} 18.6`,
      `M7.4 15V${y}M16 15V${y}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ice skate', 'ice rink', 'speed skating', 'skating boots', 'winter sport', 'blade',
    'skate rental', 'go skating', 'boot with a blade', 'hockey skates', 'skate on a frozen lake',
    'skating lesson', 'glide on ice', 'sharpen skates', 'winter fun', 'skating show',
    'fell on the ice', 'rent skates', 'hockey', 'pirouette', 'ice dance',
    'boot with metal under it', 'rink opening hours', 'winter date idea', 'blade sharpening',
    'triple axel', 'glide', 'skating party',
  ],
  tr: [
    'buz pateni', 'artistik patinaj', 'buzda kaymak', 'bıçaklı ayakkabı', 'kış sporu', 'hız pateni',
    'paten ayakkabısı', 'buz sahası', 'paten kirala', 'paten yapmak', 'kayma dersi',
    'donmuş gölde kaymak', 'buz hokeyi pateni', 'altı bıçaklı bot', 'patinaj kursu',
    'buz pistine gidelim', 'buz gösterisi', 'buzda düştüm', 'demirli ayakkabı',
    'alışveriş merkezindeki buz pisti', 'buz dansı', 'paten bileme', 'ays skeyt',
    'çocuk paten dersi', 'buzda dans', 'altında demir olan çizme', 'hokey',
    'piste kaç numara ayakkabı', 'kışın çocukla ne yapılır', 'pirüet', 'buz pateni hocası',
    'buz üstünde şov', 'olimpiyat patinajı',
  ],
};
