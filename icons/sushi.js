import { capInset, ellipse, round } from '#draw';

export const about = {
  name: { en: 'Sushi', tr: 'Suşi' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['maki', 'sushi roll', 'japanese food'],
    tr: ['maki', 'japon yemeği', 'suşi rulosu'],
  },
};

export function draw(p) {
  const c = capInset(p) * 0.7;
  return {
    // A roll cut across: rice and filling on top, seaweed around the side.
    body: [ellipse(8, p.simple ? 5 : 4.6, 0, 10, p.simple ? 11.6 : 12)],
    dots: [p.simple ? ellipse(2.4, 1.3, 0, 10, 11.6) : ellipse(2.9, 1.5, 0, 10, 12)],
    solid: [
      'M2 14.8C3.4 17 6.4 18.1 10 18.1S16.6 17 18 14.8V17.8C18 20.4 14.4 22.4 10 22.4S2 20.4 2 17.8z',
    ],
    lines: [
      `M9.6 7.8L${round(17 - c)} ${round(1.6 + c)}`,
      `M17.4 10.6L${round(22.4 - c)} ${round(4.6 + c)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'japanese food', 'raw fish', 'sushi roll', 'japanese cuisine', 'sushi bar', 'rice and fish',
    'asian food', 'salmon sushi', 'seaweed roll', 'maki', 'california roll', 'eat with chopsticks',
    'wasabi and soy sauce', 'sushi platter', 'seafood', 'sushi night', 'omakase',
    'rice wrapped in black stuff', 'little round rice bites', 'uncooked fish dinner',
    'date night japanese', 'sashimi', 'temaki', 'nori', 'tempura', 'conveyor belt restaurant',
    'fish roe', 'salmon avocado roll',
  ],
  tr: [
    'suşi', 'sushi', 'japon yemeği', 'çiğ balık', 'maki', 'pirinç rulo', 'nigiri', 'japon mutfağı',
    'suşi restoranı', 'somonlu pirinç', 'uzak doğu yemeği', 'yosun sarma', 'balıklı pirinç lokması',
    'asya mutfağı', 'suşi menüsü', 'çubukla yenen rulo', 'wasabi', 'soya sosu', 'suşi tabağı',
    'suşi sipariş et', 'deniz ürünü', 'japonların meşhur yemeği', 'pişmemiş balık',
    'içi pilav dışı yosun', 'yuvarlak kesilmiş pirinç', 'çubukla yemek', 'suşi yiyelim mi',
    'saşimi', 'vasabi', 'ton balıklı pirinç', 'all you can eat', 'japon lokantası', 'suşici',
  ],
};
