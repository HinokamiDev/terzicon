import { path, rect } from '#draw';

export const about = {
  name: { en: 'Baby bottle', tr: 'Biberon' },
  label: { en: 'Feeding', tr: 'Beslenme' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: { en: ['feeding bottle', 'milk', 'feeding'], tr: ['beslenme', 'süt', 'mama şişesi'] },
};

export function draw(p) {
  return {
    body: [path(rect(5.8, 10, 12.4, 12), { ...p, radius: Math.max(p.radius, 1) })],
    solid: [
      path(rect(6.2, 6.6, 11.6, 2.4, 0.4), p),
      'M9.2 5.8C9.2 4.7 10.7 4.7 10.7 3.3A1.3 1.3 0 0 1 13.3 3.3C13.3 4.7 14.8 4.7 14.8 5.8z',
    ],
    details: p.simple ? ['M5.8 15.8H11'] : ['M5.8 14H10.6M5.8 17.8H10.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'baby bottle', 'feeding bottle', 'milk bottle', 'bottle', 'feeding', 'formula milk',
    'nursing bottle', 'bottle feeding', 'infant bottle', 'baby milk', 'teat bottle',
    'feed the baby', 'baby is hungry', 'night feed', 'breast milk storage', 'anti colic',
    'bottle with rubber tip', 'warm the milk', 'sterilise', 'not breastfeeding',
    'hold my own bottle', 'milk time', 'sippy', 'measure the formula',
  ],
  tr: [
    'biberon', 'mama şişesi', 'süt şişesi', 'emzikli şişe', 'bebek şişesi', 'bebek sütü',
    'biberonla besleme', 'beslenme', 'süt', 'formül süt', 'ölçülü şişe', 'bebeği doyurmak',
    'gece beslemesi', 'biberon ucu', 'bebek acıktı', 'anne sütü yetmiyor',
    'gece uyanıyor süt istiyor', 'sütü neyle vereyim', 'gaz yapmayan', 'ucu emilen şişe',
    'süt ısıtıcı', 'süt saklama', 'üstünde çizgiler olan şişe', 'mama hazırlama', 'emzirme',
    'sterilize et', 'şişeyle süt vermek', 'kaşıksız besleme', 'ucu lastikli şişe',
  ],
};
