import { capInset, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Angle', tr: 'Açı' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['angle in degrees', 'acute angle', 'protractor'],
    tr: ['açı derecesi', 'dar açı', 'açıölçer'],
  },
};

export function draw(p) {
  const y = round(20.8 - p.weight / 2);
  const x = 3.6;
  const slope = (56 * Math.PI) / 180;
  // Point on the upper side, so that the arc ends exactly on its line.
  const at = (r) => [round(x + r * Math.cos(slope)), round(y - r * Math.sin(slope))];
  const r = 10;
  return {
    lines: [
      line([at(20.6 - capInset(p)), [x, y], [round(22 - capInset(p)), y]], evenRadius(p, 0.8)),
      `M${at(r).join(' ')}A${r} ${r} 0 0 1 ${x + r} ${y}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'measure an angle', 'two lines meeting', 'angle with an arc', 'corner angle', 'vertex',
    'geometry angle', 'rotation angle', 'slope', 'incline', 'geometry homework', 'set the angle',
    'gradient direction', 'steepness', 'theta', 'angle between two lines', '60 degrees',
    '45 degrees', 'right angle', 'not square corner', 'how tilted is it', 'trigonometry', 'obtuse',
    'set square', 'bevel', 'pitch of the roof', 'camera angle', 'sine and cosine', 'miter cut',
  ],
  tr: [
    'açı ölç', 'açı ölçer', 'iletki', 'iki doğrunun arası', 'dar açı geniş açı', 'açının köşesi',
    'geometri açısı', 'eğim', 'eğim açısı', 'dönme açısı', 'açı ayarı', 'yaylı açı',
    'geometri ödevi', 'açı hesaplama', 'iki çizgi arasındaki açı', 'meyil', 'teta', 'diklik',
    'gönye', 'kırk beş derece', 'kaç derece eğik', 'rampa ne kadar dik', 'iletkiyle ölçülen',
    'iki çubuğun arası', 'zaviye', 'matematik sorusu üçgen iç', 'kamera açısı',
    'duvar gönyesinde değil', 'marangoz ölçüsü', 'köşe kaç derece', 'sinüs kosinüs', 'bakış açısı',
    'yatırma derecesi',
  ],
};
