import { path } from '#draw';

export const about = {
  name: { en: 'Energy', tr: 'Enerji' },
  hint: { en: 'Power or energy used.', tr: 'Güç ya da tüketilen enerji.' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: {
    en: ['efficiency', 'power', 'bolt', 'zap', 'lightning'],
    tr: ['elektrik', 'verimlilik', 'yüksek verimlilik', 'şimşek', 'hızlı şarj'],
  },
  aliases: { sfSymbols: ['bolt'] },
};

export function draw(p, behindSign) {
  const bolt = [
    [13.8, 1.8, 0.35],
    [4, 13.8, 0.35],
    [11, 13.8, 0],
    [10.2, 22.2, 0.35],
    [20, 10.2, 0.35],
    [13, 10.2, 0],
  ];
  // Half a bolt is not a bolt: with a sign it gets a little smaller and stays whole.
  const place = ([x, y, corner]) => [2 + (x - 4) * 0.88, 1.8 + (y - 1.8) * 0.88, corner];
  return { body: [path(behindSign ? bolt.map(place) : bolt, p)] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'energy', 'lightning', 'bolt', 'electricity', 'power', 'flash', 'thunder', 'electric',
    'fast charging', 'energy consumption', 'voltage', 'efficiency', 'electric bill',
    'how many watts', 'jagged line from sky', 'storm strike', 'charged up', 'current',
    'energy rating', 'turbo mode', 'kilowatt hours', 'high voltage', 'supercharged', 'electrician',
  ],
  tr: [
    'enerji', 'şimşek', 'elektrik', 'yıldırım', 'güç', 'elektrikli', 'hızlı şarj', 'verimlilik',
    'enerji tüketimi', 'enerji sınıfı', 'akım', 'voltaj', 'hızlı işlem', 'zikzak',
    'elektrik faturası', 'çok elektrik yakıyor mu', 'cereyan', 'gökten düşen ışık',
    'fırtınada çakan', 'prizden gelen', 'çarpılma tehlikesi', 'dinamizm', 'kaç watt', 'gücüm bitti',
    'turbo', 'kilovat saat', 'elektrik tesisatı', 'jeneratör', 'hızlandır', 'zıpkın gibi',
  ],
};
