import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Beaker', tr: 'Beher' },
  topic: 'School and science',
  sectors: ['education', 'health', 'cosmetics'],
  words: {
    en: ['lab beaker', 'glass beaker', 'measuring glass', 'laboratory glassware'],
    tr: ['laboratuvar beheri', 'beherglas', 'ölçekli cam kap', 'deney kabı'],
  },
};

export function draw(p) {
  const marks = p.simple
    ? [
        [9.4, 14],
        [14.6, 14],
      ]
    : [
        [7.8, 15.4],
        [12, 12.6],
        [16.2, 15.4],
      ];
  return {
    // The lip pulls out into a spout on the left; that and the marks tell it from a drinking glass.
    body: [
      path(
        [
          [2, 2.6, 0.2],
          [20.6, 2.6, 0.2],
          [20.6, 21.6, 1.6],
          [5, 21.6, 1.6],
          [5, 6.8, 0.4],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: marks.map(([y, from]) => `M${from} ${y}H19.6`),
    cutouts: marks.map(([y, from]) => `M${from} ${y}H22`),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chemistry class', 'science lab', 'mix the solution', 'graduated glass', 'liquid measure',
    'fill to the mark', 'pour the liquid', 'lab equipment', 'chemistry set', 'school laboratory',
    'dilute', 'heat the liquid', 'solution preparation', 'science project', 'glass with spout',
    'glass with measuring lines', 'chemistry class glass', 'liquid measuring cup lab',
    'mix chemicals', 'cup with a spout', 'science experiment', 'flat bottom lab cup',
    'milliliter marks', 'chemical solution container', 'test sample glass',
  ],
  tr: [
    'kimya dersi', 'fen laboratuvarı', 'çözelti hazırlamak', 'sıvı ölçmek', 'çizgiye kadar doldur',
    'cam laboratuvar kabı', 'sıvıyı karıştır', 'laboratuvar malzemesi', 'okul laboratuvarı',
    'kimya seti', 'ağzı gagalı cam kap', 'seyreltmek', 'fen projesi', 'çözelti kabı',
    'ölçü çizgili bardak', 'üstünde çizgiler olan bardak', 'kimya dersinde kullanılan cam',
    'içi sıvılı ölçekli kap', 'ağzı gagalı cam bardak', 'sıvı ölçülen kap', 'kimya laboratuvarı',
    'kimya deneyi yapmak', 'düz tabanlı cam kap', 'mililitre çizgili kap', 'karışım hazırlanan kap',
    'deney yapan', 'fen dersi malzemesi', 'numune kabı',
  ],
};
