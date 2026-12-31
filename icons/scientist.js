import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Scientist', tr: 'Bilim insanı' },
  topic: 'School and science',
  sectors: ['education', 'health', 'cosmetics'],
  words: {
    en: ['researcher', 'chemist', 'lab worker'],
    tr: ['bilim adamı', 'bilim kadını', 'araştırmacı'],
  },
};

const FLASK = [
  [15.6, 11.6, 0],
  [18.6, 11.6, 0],
  [18.6, 14.4, 0.4],
  [22.2, 22],
  [12, 22],
  [15.6, 14.4, 0.4],
];

/** Lab coat and a flask in front of it. */
export function draw(p) {
  return {
    body: [
      circle(9.4, 6.4, 4.4),
      path(
        [
          [2, 22, 0.5],
          [2, 12.6, { radius: 4.6 }],
          [16.8, 12.6, { radius: 4.6 }],
          [16.8, 22, 0.5],
        ],
        p,
      ),
    ],
    gap: ['M13.6 9.6H20.6V14L25 24H9.6L13.6 14.4z'],
    solid: [path(FLASK, evenRadius(p, 1.2))],
    details: ['M6 12.6L9 17.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'scientist', 'researcher', 'chemist', 'biologist', 'lab worker', 'laboratory staff', 'lab coat',
    'person with a flask', 'research and development', 'science teacher', 'developed by scientists',
    'lab technician', 'person doing an experiment', 'academic', 'inventor', 'person in lab coat',
    'does experiments', 'mad professor', 'einstein', 'research team', 'r and d', 'physicist',
    'vaccine developer', 'goggles and coat',
  ],
  tr: [
    'bilim insanı', 'bilim adamı', 'bilim kadını', 'araştırmacı', 'akademisyen', 'kimyager',
    'biyolog', 'laboratuvar çalışanı', 'laborant', 'deney yapan', 'beyaz önlüklü', 'önlüklü kişi',
    'ar ge ekibi', 'bilim insanlarıyla geliştirildi', 'mucit', 'kimya öğretmeni',
    'beyaz önlüklü kişi', 'gözlüklü laborant', 'deney yapan kişi', 'einstein', 'çılgın profesör',
    'laboratuvarda çalışan', 'aşı geliştiren', 'tübitak', 'araştırma ekibi', 'fizikçi',
    'deney tüpü tutan', 'bilimle uğraşan', 'aşı bulan',
  ],
};
