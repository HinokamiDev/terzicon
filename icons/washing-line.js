import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Washing line', tr: 'Çamaşır askısı' },
  topic: 'Clothing and care',
  sectors: ['home', 'fashion'],
  words: {
    en: ['clothesline', 'laundry line', 'air dry'],
    tr: ['çamaşır ipi', 'mandal', 'asarak kurutma'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    body: [
      path(
        [
          [6, 7.6],
          [9.2, 7.6, 0],
          [12, 10, 0.8],
          [14.8, 7.6, 0],
          [18, 7.6],
          [22, 12.4, 0.5],
          [18.8, 15.4, 0.5],
          [17.4, 14, 0],
          [17.4, 22],
          [6.6, 22],
          [6.6, 14, 0],
          [5.2, 15.4, 0.5],
          [2, 12.4, 0.5],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [`M${round(2 + c)} 4.6H${round(22 - c)}`],
    solid: [
      path(rect(6.4, 2, 2.6, 6.6), evenRadius(p, 0.8)),
      path(rect(15, 2, 2.6, 6.6), evenRadius(p, 0.8)),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'washing line', 'clothesline', 'clothes line', 'laundry line', 'air dry', 'line dry',
    'hang to dry', 'hang out the washing', 'dry the laundry', 'clothes pegs', 'clothespin',
    'wet clothes', 'no tumble dryer', 'drying outside', 'shirt on a line', 'laundry day',
    'balcony laundry', 'do not tumble dry', 'clothes still damp', 'washing on the line',
    'drying rack', 'bring in the washing', 'clothes flapping in the wind', 'peg it out', 'airer',
    'backyard line', 'sheets drying', 'hang dry only', 'clothes horse', 'no dryer at home',
  ],
  tr: [
    'çamaşır askısı', 'çamaşır ipi', 'çamaşır asmak', 'mandal', 'mandallı çamaşır',
    'asarak kurutma', 'çamaşır kurutma', 'ipe asmak', 'ıslak çamaşır', 'balkonda çamaşır',
    'çamaşırlar kurusun', 'kurutma makinesine atmayın', 'güneşte kurutmak', 'çamaşır günü',
    'ipte tişört', 'çamaşır serme', 'çamaşır kurutmalık', 'çamaşırları topla',
    'kıyafetler hâlâ nemli', 'ip gerip asmak', 'çamaşırlık', 'yağmur yağıyor çamaşırı al',
    'iki direk arası ip', 'asılı gömlek', 'kurutma makinesi yok', 'terasta ip',
    'rüzgârda sallanan çamaşır', 'tel çamaşırlık', 'arka bahçede çarşaf', 'asarak kurutunuz',
    'mandalla tutturmak', 'komşunun çamaşırı damlıyor', 'apartman çamaşır ipi',
  ],
};
