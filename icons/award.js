import { around, noRadius, path, round, star } from '#draw';

export const about = {
  name: { en: 'Award', tr: 'Ödül' },
  topic: 'Games and culture',
  sectors: ['education', 'software'],
  words: {
    en: ['rosette', 'prize', 'honor', 'award ribbon'],
    tr: ['ödül rozeti', 'kokart', 'onur ödülü'],
  },
};

const PLEATS = around(
  12,
  (a) => `${round(12 + 7.1 * Math.cos(a))} ${round(9.9 + 7.1 * Math.sin(a))}`,
);

/** A pleated rosette with two loose tails; the medal hangs from its ribbon, the warranty has a check. */
export function draw(p) {
  const tail = [
    [6.2, 17],
    [10.6, 19],
    [9.2, 22.4],
    [7.4, 20.8],
    [4.6, 21],
  ];
  return {
    body: [
      `M${PLEATS[0]}${[...PLEATS.slice(1), PLEATS[0]].map((to) => `A2.2 2.2 0 0 1 ${to}`).join('')}z`,
    ],
    dots: [star(p, 12, 10.1, p.simple ? 3 : 3.6)],
    solid: [tail, tail.map(([x, y]) => [24 - x, y])].map((points) => path(points, noRadius(p))),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'award', 'badge', 'ribbon', 'rosette', 'prize', 'recognition', 'award winning', 'accolade',
    'honor', 'best of', 'reward', 'blue ribbon', 'winner badge', 'award of the year',
    'best in show', 'our awards', 'employee of the month', 'excellence', 'top rated',
    'award ceremony', 'we won', 'first prize', 'plaque', 'two ribbons hanging',
    'award winning service', 'got nominated', 'hall of fame', 'badge of honour',
    'seal of excellence', 'achievement unlocked', 'commendation', 'design award',
  ],
  tr: [
    'ödül', 'ödül rozeti', 'kurdeleli rozet', 'ödüllü ürün', 'kalite ödülü', 'takdir', 'rozet',
    'kokart', 'en iyi seçildi', 'onur ödülü', 'yılın ürünü', 'ödüllerimiz', 'ödül töreni',
    'ayın çalışanı', 'ödül kazandık', 'başarı rozeti', 'üstün hizmet', 'jüri özel ödülü',
    'tırtıklı rozet', 'takdirname', 'birinci oldum', 'plaket', 'liyakat', 'mükafat',
    'yakaya takılan kurdele', 'altından iki şerit sarkan yuvarlak', 'işletme ödülü',
    'tasarım ödülü', 'tescilli kalite', 'ödüle layık görüldü', 'aldığımız ödüller',
    'en iyi hizmet seçildi', 'başarımı kutladılar', 'yarışmada derece', 'teşvik ödülü',
  ],
};
