import { drop, round } from '#draw';

export const about = {
  name: { en: 'Fuel level', tr: 'Yakıt seviyesi' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: {
    en: ['fuel gauge', 'tank level', 'fuel indicator'],
    tr: ['yakıt göstergesi', 'depo seviyesi', 'benzin göstergesi'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const r = round(10 - half);
  return {
    lines: [
      `M${round(12 - r)} 14.4V13A${r} ${r} 0 0 1 ${round(12 + r)} 13V14.4`,
      'M12 13L16.6 7.6',
    ],
    solid: [drop(12, 13.6, 1.62)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'how much gas is left', 'same level when returned', 'half a tank', 'low on fuel',
    'gauge with a drop', 'running on empty', 'full to full', 'level in the tank', 'fuel remaining',
    'needle shows fuel',
  ],
  tr: [
    'depoda ne kadar var', 'aldığım seviyede bırak', 'yarım depo', 'yakıt bitiyor', 'benzin azaldı',
    'yakıt ışığı yandı', 'kalan yakıt', 'ibre', 'aynı seviyede teslim', 'depo kaçta',
    'yakıt seviyesinde iade', 'damlalı gösterge',
  ],
};
