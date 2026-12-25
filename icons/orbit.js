import { circle, round } from '#draw';

export const about = {
  name: { en: 'Orbit', tr: 'Yörünge' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['moon orbit', 'solar system', 'revolve'],
    tr: ['gezegen', 'uydu yörüngesi', 'güneş sistemi', 'dönme'],
  },
};

export function draw(p) {
  const r = 9.2 - p.weight / 2 + 0.6;
  // The orbit leaves room around the moon.
  const at = (degrees) =>
    `${round(12 + r * Math.cos((degrees * Math.PI) / 180))} ${round(12 + r * Math.sin((degrees * Math.PI) / 180))}`;
  const open = p.roundCaps ? 34 : 27;
  return {
    body: [circle(12, 12, 4.2)],
    solid: [circle(5.6, 5.6, 2.6)],
    lines: [`M${at(-135 + open)}A${round(r)} ${round(r)} 0 1 1 ${at(-135 - open)}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'orbit', 'planet with a moon', 'solar system', 'going around', 'revolve', 'planetary',
    'moon around a planet', 'circle around', 'trajectory', 'gravity', 'space path', 'in orbit',
    'celestial body', 'round and round', 'astronomy class', 'dot on a ring',
    'small ball circling big ball', 'how the moon moves', 'ring around a planet', 'orbital',
    'ellipse', 'kepler', 'space station path', 'school planet project', 'one year around the sun',
    'circling around me', 'like saturn', 'revolving body',
  ],
  tr: [
    'yörünge', 'gezegen ve uydusu', 'güneş sistemi', 'etrafında dönmek', 'gezegen',
    'çevresinde dönen', 'yörüngede', 'yer çekimi', 'kütle çekimi', 'gök cismi', 'dönüp duran',
    'gezegenin ayı', 'uzay yolu', 'fen bilimleri', 'astronomi dersi', 'halkadaki nokta', 'dolanma',
    'ayın dünya etrafında dönmesi', 'topun çevresinde halka', 'etrafında tur atan küçük top',
    'mahrek', 'medar', 'uydumuz ay', 'dünyanın dönüşü', 'uzay istasyonu', 'etrafımda dönüp duruyor',
    'satürn gibi', 'eliptik yol', 'gezegen ödevi', 'güneşin çevresinde bir yıl', 'uzay ajansı',
  ],
};
