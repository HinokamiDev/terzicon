import { circle, noRadius, path, rotatePoints } from '#draw';

export const about = {
  name: { en: 'Judge', tr: 'Hâkim' },
  topic: 'Time and documents',
  sectors: ['finance', 'education'],
  words: {
    en: ['magistrate', 'court judge', 'justice'],
    tr: ['yargıç', 'mahkeme başkanı', 'hukukçu'],
  },
};

const GAVEL = [
  [13.9, 3.4],
  [15.7, 3.4],
  [15.7, 4.1],
  [20.3, 4.1],
  [20.3, 3.4],
  [22.1, 3.4],
  [22.1, 8],
  [20.3, 8],
  [20.3, 7.3],
  [15.7, 7.3],
  [15.7, 8],
  [13.9, 8],
];

/** Robe with its collar, and a raised gavel. */
export function draw(p) {
  return {
    body: [
      circle(8.4, 6.4, 4.2),
      path(
        [
          [2, 22, 0.5],
          [2, 12.6, { radius: 4.6 }],
          [15.4, 12.6, { radius: 4.6 }],
          [15.4, 22, 0.5],
        ],
        p,
      ),
    ],
    details: ['M5 12L8.7 17.4L12.4 12M8.7 17V23'],
    lines: ['M17.5 6.4L13.8 10.4'],
    solid: [
      path(
        rotatePoints(GAVEL, 45, 18, 5.7).map(([x, y]) => [x - 0.1, y + 0.7]),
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
    'judge', 'magistrate', 'justice', 'court judge', 'person with gavel', 'trial', 'courthouse',
    'hearing', 'judiciary', 'jury member', 'contest judge', 'who decides', 'ruling', 'robe',
    'verdict', 'person in black robe', 'decides the case', 'courtroom', 'gives the verdict',
    'bangs the gavel', 'lawsuit', 'your honor', 'court hearing', 'talent show jury',
    'legal decision',
  ],
  tr: [
    'hâkim', 'hakim', 'yargıç', 'cübbeli kişi', 'mahkeme başkanı', 'adalet dağıtan', 'duruşma',
    'yargılama', 'hukukçu', 'jüri üyesi', 'karar veren', 'tokmaklı kişi', 'adliye', 'hâkim kararı',
    'hâkim karşısına çıkmak', 'mahkemede karar veren', 'tokmak vuran', 'karar vermek',
    'hüküm veren', 'dava', 'mahkeme salonu', 'kürsüde oturan', 'yarışma jürisi', 'kadı',
    'hükmü okuyan', 'kararı açıklayan', 'siyah cübbe giyen', 'ceza veren', 'davaya bakan',
  ],
};
