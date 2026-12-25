import { maxRadius, path, ray, round } from '#draw';

export const about = {
  name: { en: 'Solar panel', tr: 'Güneş paneli' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: { en: ['solar', 'photovoltaic'], tr: ['güneş enerjisi'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5.4, 11.8],
          [18.6, 11.8],
          [22, 21.4],
          [2, 21.4],
        ],
        maxRadius(p, 1.4),
      ),
    ],
    details: p.simple ? ['M12 11.8V21.4'] : ['M3.6 16.6H20.4', 'M12 11.8V21.4'],
    solid: [
      'M8 9.2A4 4 0 0 1 16 9.2z',
      ...(p.contrast && !p.simple
        ? [-90, -142, -38].map((a) => ray(12, 9.4, a, 5.4, 6.9, p.weight * 0.8))
        : []),
    ],
    lines:
      p.simple || p.contrast
        ? null
        : [
            `M12 ${p.roundCaps ? round(2 + p.weight / 2) : 2.1}V${p.roundCaps ? 3.6 : 3.8}M5.6 5.4L6.8 6.4M18.4 5.4L17.2 6.4`,
          ],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'solar energy', 'solar power', 'photovoltaic', 'pv panel', 'renewable energy', 'sun power',
    'rooftop solar', 'solar cells', 'clean energy', 'solar system', 'lower my power bill',
    'make my own electricity', 'panels on the roof', 'off grid', 'free energy from sun',
    'sunlight to electricity', 'blue grid sheet', 'home solar', 'photovoltaics array',
    'green power', 'charge from sunlight', 'sun collector',
  ],
  tr: [
    'güneş paneli', 'solar panel', 'güneş enerjisi', 'solar', 'güneşten elektrik', 'güneş pili',
    'fotovoltaik', 'güneş enerjisi sistemi', 'çatı paneli', 'yenilenebilir enerji', 'güneş tarlası',
    'güneşli panel', 'temiz enerji', 'güneşle şarj', 'elektrik faturam çok geliyor',
    'kendi elektriğimi üreteyim', 'damdaki paneller', 'çatıya kurulan levha', 'güneşten şarj',
    'güneş ışığını elektriğe çevir', 'bedava elektrik', 'karavana panel', 'ges',
    'kareli mavi levha', 'güneş kolektörü', 'şebekeden bağımsız', 'çatıma kaç panel sığar',
    'gün ışığıyla çalışan', 'kare kare levha ve güneş', 'doğadan enerji',
  ],
};
