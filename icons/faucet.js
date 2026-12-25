import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Faucet', tr: 'Musluk' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['tap', 'plumbing', 'water', 'sink tap'],
    tr: ['su tesisatı', 'batarya musluk', 'çeşme', 'su'],
  },
  aliases: { sfSymbols: ['spigot'] },
};

export function draw(p) {
  return {
    body: ['M2 8.6H13.4A6.8 6.8 0 0 1 20.2 15.4V16.4H14.8V15.4A1.4 1.4 0 0 0 13.4 14H2z'],
    lines: [
      'M8.4 8.6V4.4',
      `M${round(4.6 + capInset(p))} ${round(2.4 + p.weight / 2)}H${round(12.2 - capInset(p))}`,
    ],
    solid: [
      'M17.5 18.2C17.5 18.2 19.1 20 19.1 21A1.6 1.6 0 0 1 15.9 21C15.9 20 17.5 18.2 17.5 18.2z',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dripping tap', 'leaking tap', 'no water', 'turn on the water', 'turn off the water',
    'wash your hands', 'call a plumber', 'water bill', 'mixer tap', 'save water', 'water leak',
    'kitchen faucet', 'faucet', 'tap', 'water tap', 'plumbing', 'sink', 'spigot', 'valve',
    'plumber', 'running water', 'bathroom fixture', 'kitchen tap', 'water supply',
  ],
  tr: [
    'suyu aç', 'suyu kapat', 'musluk damlatıyor', 'su kaçağı', 'su kesintisi', 'sular kesik',
    'su gelmiyor', 'lavabonun üstündeki', 'elini yıka', 'tesisatçı çağır', 'su arızası',
    'mutfak musluğu', 'armatür', 'içilebilir su', 'musluk', 'batarya musluk', 'çeşme', 'su',
    'lavabo', 'tesisat', 'tesisatçı', 'banyo musluğu', 'mutfak bataryası', 'su akıtmak', 'vana',
    'damlayan musluk', 'su faturası', 'su tasarrufu',
  ],
};
