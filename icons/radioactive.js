import { around, circle, round } from '#draw';

export const about = {
  name: { en: 'Radioactive', tr: 'Radyoaktif' },
  topic: 'Fuel and energy',
  sectors: ['education', 'health'],
  words: {
    en: ['radiation', 'nuclear', 'trefoil'],
    tr: ['radyasyon', 'nükleer', 'nükleer tehlike'],
  },
};

/** Trefoil: three blades of a sixth of a circle, one of them pointing down. */
export function draw() {
  const at = (r, a) => `${round(12 + r * Math.cos(a))} ${round(11 + r * Math.sin(a))}`;
  const [near, far, half] = [3.9, 10.4, Math.PI / 6];
  const blades = around(3, (up) => {
    const [from, to] = [up + Math.PI - half, up + Math.PI + half];
    return `M${at(near, from)}L${at(far, from)}A${far} ${far} 0 0 1 ${at(far, to)}L${at(near, to)}A${near} ${near} 0 0 0 ${at(near, from)}z`;
  });
  return { solid: [...blades, circle(12, 11, 2.2)] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'radioactive', 'radiation', 'nuclear', 'atomic', 'nuclear hazard', 'radiation warning',
    'radiation sign', 'trefoil', 'nuclear plant', 'nuclear waste', 'fallout', 'x ray area',
    'radioactive material', 'nuclear power', 'three blades sign', 'yellow black warning',
    'x ray room', 'chernobyl', 'uranium', 'hazard symbol', 'power plant danger',
    'circle with three wedges', 'nuclear reactor', 'dangerous rays',
  ],
  tr: [
    'radyoaktif', 'radyasyon', 'radyasyon işareti', 'nükleer', 'nükleer tehlike', 'nükleer santral',
    'nükleer atık', 'atom enerjisi', 'radyoaktif madde', 'ışıma', 'zararlı ışın', 'röntgen odası',
    'röntgen uyarısı', 'üç kanatlı işaret', 'sarı siyah uyarı', 'pervane gibi tehlike işareti',
    'çernobil', 'atom bombası', 'uranyum', 'tehlikeli madde', 'ışın tehlikesi', 'fallout oyunu',
    'zehirli atık', 'girilmez radyasyon', 'akkuyu', 'zehirli ışın yayan',
    'daire etrafında üç dilim', 'nükleer kaza',
  ],
};
