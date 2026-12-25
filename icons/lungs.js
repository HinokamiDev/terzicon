import { capInset, mirrorPath, round } from '#draw';

export const about = {
  name: { en: 'Lungs', tr: 'Akciğer' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['respiratory', 'breathing', 'pulmonology'],
    tr: ['solunum', 'göğüs hastalıkları', 'nefes'],
  },
  aliases: { sfSymbols: ['lungs'] },
};

export function draw(p) {
  const k =
    'M10 9.6C10 6.6 8.6 5 7 6.2C4.2 8.4 2 13.6 2 18C2 21 3.4 22 5.6 21.4C7.8 20.8 10 20.4 10 17.4z';
  return {
    body: [k, mirrorPath(k)],
    lines: [`M12 ${round(2 + capInset(p))}V9.4M10 12.4L12 9.4L14 12.4`],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lungs', 'lung', 'breathing', 'breathe', 'respiratory', 'respiration', 'pulmonary',
    'chest health', 'breathing exercise', 'shortness of breath', 'oxygen', 'pulmonology',
    'cant catch my breath', 'cough wont go away', 'two organs in the chest', 'fill with air',
    'asthma', 'bronchitis', 'pneumonia', 'copd', 'inhale exhale', 'book a chest doctor',
    'chest x ray', 'smoke free clinic',
  ],
  tr: [
    'akciğer', 'akciğerler', 'ciğer', 'nefes', 'nefes almak', 'solunum', 'solunum sistemi',
    'göğüs hastalıkları', 'nefes egzersizi', 'organ', 'nefes darlığı', 'oksijen', 'göğüs filmi',
    'öksürük', 'iç organ', 'nefesim daralıyor', 'öksürüğüm geçmiyor', 'sigarayı bırakmak istiyorum',
    'göğsümüzde iki tane olan', 'içimize hava çeken organ', 'astım', 'bronşit', 'zatürre', 'koah',
    'ak ciğer', 'balgam', 'göğüs hastalıkları randevusu', 'solunum testi',
    'sigara bıraktırma polikliniği', 'bronş', 'derin nefes al',
  ],
};
