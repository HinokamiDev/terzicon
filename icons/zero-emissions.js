import { circle, cloud, round } from '#draw';

export const about = {
  name: { en: 'Zero emissions', tr: 'Sıfır emisyon' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: { en: ['zero emission', 'co2', 'carbon free'], tr: ['emisyonsuz', 'karbonsuz'] },
};

export function draw() {
  return {
    body: ['M7.2 19A5.2 5.2 0 0 1 6.3 8.7A6 6 0 0 1 17.7 8.7A5.2 5.2 0 0 1 16.8 19z'],
    lines: ['M4 3L20.4 21.4'],
    gap: ['M5.9 1.7L22.3 20.1L18.5 22.7L2.1 4.3z'],
  };
}

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  crossed: {
    name: { en: 'Zero emissions, crossed', tr: 'Sıfır emisyon, çizili' },
    words: { en: ['crossed cloud'], tr: ['üstü çizili bulut'] },
    draw,
  },
  circle: {
    name: { en: 'Zero emissions, circle', tr: 'Sıfır emisyon, daire' },
    words: { en: ['cloud circle'], tr: ['daire içinde bulut'] },
    draw: (p) => {
      const h = round(Math.min(Math.max(p.weight, 1.5), 2.1) * 0.71);
      const u = 5.7;
      const v = 18.3;
      return {
        body: [circle(12, 12, 10)],
        dots: [
          cloud(12, 11.6, 0.56) +
            `M${round(u + h / 2)} ${round(u - h / 2)}L${round(u - h / 2)} ${round(u + h / 2)}L${round(v - h / 2)} ${round(v + h / 2)}L${round(v + h / 2)} ${round(v - h / 2)}z`,
        ],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'zero emissions', 'zero emission', 'emission free', 'carbon free', 'no exhaust', 'eco friendly',
    'environmentally friendly', 'green', 'clean air', 'carbon neutral', 'low carbon',
    'good for the planet', 'no fumes', 'climate friendly', 'greenhouse gas', 'sustainable',
    'no pollution', 'save the earth', 'clean driving', 'net zero', 'tailpipe free', 'no smoke',
    'kind to nature',
  ],
  tr: [
    'sıfır emisyon', 'emisyonsuz', 'karbonsuz', 'karbon salınımı yok', 'egzoz yok', 'co2',
    'çevreci', 'çevre dostu', 'doğaya zarar vermez', 'temiz hava', 'karbon ayak izi',
    'yeşil ulaşım', 'hava kirletmez', 'yapraklı işaret', 'havayı kirletmesin', 'doğayı düşünüyorum',
    'çocuklarımıza temiz dünya', 'duman çıkarmayan', 'vicdanım rahat', 'iklim dostu', 'sera gazı',
    'zehirli gaz yok', 'sürdürülebilir', 'küresel ısınma', 'yeşil seçim', 'egzozdan duman çıkmaz',
    'ekolojik', 'atmosfere zarar yok', 'doğa dostu sürüş', 'karbon nötr',
  ],
};
