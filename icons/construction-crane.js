import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Construction crane', tr: 'Vinç' },
  topic: 'Vans and cargo',
  sectors: ['home', 'logistics'],
  words: {
    en: ['crane', 'tower crane', 'building crane'],
    tr: ['kule vinç', 'inşaat vinci', 'yük vinci'],
  },
};

export function draw(p) {
  // Small drawings keep one brace in a wider mast, so that it stays open.
  const [left, width] = p.simple ? [5.8, 7.4] : [6.4, 6];
  const right = round(left + width);
  const middle = round(left + width / 2);
  return {
    // Tower crane: the mast stands off center, the long arm carries the load.
    body: [path(rect(left, 8.4, width, 13.6, 0), p)],
    details: [p.simple ? `M${left} 18.8L${right} 12.4` : 'M6.4 15.6L12.4 10.8M6.4 20.6L12.4 15.8'],
    lines: [`M${round(2 + capInset(p))} 9H${round(22 - capInset(p))}`, 'M18.8 9V14'],
    fineLines: [`M3 8.6L${middle} 2.4L21 8.6`],
    solid: [
      path(rect(2, 9, 2.4, 4, 0), p),
      path(rect(16.4, 14, 4.8, 4.2, 0.4), evenRadius(p, 0.8)),
    ],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'construction crane', 'construction site', 'building site', 'heavy lifting', 'lift the load',
    'construction company', 'new building project', 'housing development', 'contractor',
    'heavy machinery', 'hoist', 'urban renewal', 'high rise construction', 'building in progress',
    'real estate project', 'work at height', 'building site machine', 'lifts heavy loads',
    'hook hanging from tower', 'lifting equipment', 't shaped tower', 'crane rental',
    'crane operator', 'skyscraper construction',
  ],
  tr: [
    'vinç', 'kule vinci', 'inşaat sahası', 'ağır yük kaldırma', 'yük kaldırmak', 'inşaat firması',
    'konut projesi', 'müteahhit', 'iş makinesi', 'kentsel dönüşüm', 'bina yapımı',
    'inşaat devam ediyor', 'toplu konut', 'yüksek bina inşaatı', 'topraktan daire', 'vinç kiralama',
    'yüksek binada malzeme kaldıran', 'şantiyedeki uzun makine', 'ucunda kanca sallanan',
    'kancalı yüksek kule', 'ağır yük kaldırmak', 'yük kaldıran makine', 'inşaat alanı',
    'gökdelen yapımı', 'vinç operatörü', 't şeklinde kule', 'havada yük taşıyan',
    'bina yapan makine', 'kancasıyla kaldıran',
  ],
};
