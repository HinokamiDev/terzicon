import { capInset, evenRadius, line, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Fire extinguisher', tr: 'Yangın söndürücü' },
  topic: 'Home and electronics',
  sectors: ['home', 'automotive'],
  words: {
    en: ['extinguisher', 'fire safety', 'foam spray'],
    tr: ['yangın tüpü', 'söndürücü', 'yangın güvenliği'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    body: [
      path(
        [
          [8.6, 8.2, { radius: 3.4 }],
          [18.6, 8.2, { radius: 3.4 }],
          [18.6, 22],
          [8.6, 22],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    details: ['M8 17H20'],
    lines: [
      line(
        [
          [13.6, 8.6],
          [13.6, 5],
          [4.2, 5, { radius: 3.4 }],
          [4.2, 14],
        ],
        noRadius(p),
      ),
      // The two arms that are squeezed together.
      `M13.6 5L${round(20.8 - c)} ${round(1.8 + c)}M13.6 5L${round(21 - c)} 6.4`,
    ],
    solid: [
      path(
        [
          [3.4, 13.4],
          [5, 13.4],
          [6.4, 19],
          [2, 19],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'firefighting equipment', 'put out fire', 'fire suppression', 'emergency equipment',
    'red cylinder', 'safety equipment', 'in case of fire', 'fire protection', 'dry powder',
    'co2 extinguisher', 'red bottle on the wall', 'kitchen fire', 'car fire', 'fire drill',
    'refill extinguisher', 'workplace safety', 'fire hazard', 'pan caught fire', 'pull the pin',
    'red tank with a hose', 'until the fire brigade arrives', 'extinguisher inspection',
    'abc extinguisher', 'smother the flames', 'grease fire', 'fire equipment supplier',
    'spray at the flames', 'red canister in hallway', 'expired extinguisher',
  ],
  tr: [
    'yangın söndürme tüpü', 'kırmızı tüp', 'söndürme cihazı', 'ateşi söndür', 'yangın çıktı',
    'yangın ekipmanı', 'itfaiye tüpü', 'köpüklü tüp', 'yangın önlemi', 'yanıyor yardım',
    'araç yangın tüpü', 'tüp dolumu', 'kuru kimyevi toz', 'duvarda asılı tüp', 'yangın anında',
    'iş güvenliği', 'yangın tatbikatı', 'yangın dolabı', 'tava alev aldı', 'mutfakta yangın',
    'kırmızı hortumlu tüp', 'itfaiye gelene kadar', 'pimini çek sık', 'yangın köşesi',
    'tüpün tarihi geçmiş', 'bagajdaki kırmızı tüp', 'muayenede sorulan tüp', 'köpük sıkan tüp',
    'söndürme tüpü nerede', 'yangın tüpü satışı', 'co2 tüpü', 'alev söndüren şey',
    'apartman yangın tüpü',
  ],
};
