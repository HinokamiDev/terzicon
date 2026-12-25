import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Anchor', tr: 'Çapa' },
  topic: 'Travel',
  sectors: ['travel'],
  words: { en: ['harbour', 'port', 'marine', 'marina'], tr: ['liman', 'demir at', 'denizcilik'] },
};

export function draw(p) {
  return {
    lines: [
      circle(12, 5.2, round(3.1 - (p.weight / 2) * 0.7)),
      'M12 7.6V20.6',
      'M7.4 10.8H16.6',
      `M${round(3.4)} ${round(12.6 + capInset(p))}A8.6 8 0 0 0 20.6 ${round(12.6 + capInset(p))}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'holds the ship in place', 'drop anchor', 'heavy thing on a chain', 'sailor', 'navy',
    'sailor tattoo', 'seaside', 'stay grounded', 'anchor link', 'shipyard', 'port of call', 'moor',
    'anchor', 'nautical', 'marine', 'harbor', 'ship anchor', 'sailing', 'boat', 'anchor point',
    'jump to section', 'maritime',
  ],
  tr: [
    'gemiyi durduran demir', 'gemiyi sabitleyen ağırlık', 'denizin dibine atılan demir',
    'dövme deseni', 'denizci dövmesi', 'sabit kal', 'sağlam dur', 'kök salmak', 'tersane', 'kaptan',
    'deniz ürünleri', 'iskeleye yanaş', 'gemi seyahati', 'kıyı kasabası', 'deniz teması', 'çapa',
    'çıpa', 'gemi çapası', 'denizcilik', 'demir atmak', 'liman', 'marina', 'gemi', 'denizci',
    'sabitle', 'sayfada bölüme git', 'tekne demiri', 'yat limanı', 'deniz işareti', 'demirlemek',
    'port',
  ],
};
