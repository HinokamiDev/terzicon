import { capInset, circle, ellipse, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Ant', tr: 'Karınca' },
  topic: 'Weather and nature',
  sectors: ['home', 'books', 'education'],
  words: {
    en: ['emmet', 'colony', 'anthill'],
    tr: ['koloni', 'karınca yuvası', 'emekçi'],
  },
};

/** From the side: three separate parts, a narrow waist and elbowed feelers. */
export function draw(p) {
  const soft = evenRadius(p, 1);
  const c = capInset(p) * 0.7;
  const foot = round(21.6 - c);
  const limb = (...points) => line(points, soft);
  return {
    body: [ellipse(5.2, 4.5, -20, 17, 9.4)],
    // The legs stand apart along the middle part, so that no two of them share a corner.
    solid: [
      ellipse(3.6, 1.9, 0, 10.2, 12.4),
      ellipse(2.9, 2.6, -24, 4.8, 11.2) + (p.simple ? '' : circle(4, 11.8, 0.75)),
    ],
    fineLines: [
      limb([8.4, 13], [5.6, 16.8], [round(3 + c), foot]),
      limb([10.4, 13], [10.4, 17.4], [9.2, foot]),
      limb([12.6, 13], [15.4, 17], [17.4, foot]),
      limb([3.8, 9.4], [4, 5.8], [round(1.6 + c), 4]),
      limb([6, 9.4], [9, 5.8], [7.6, round(2 + c)]),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ant', 'ants', 'ant colony', 'hard worker', 'anthill', 'garden bug', 'pest ant', 'tiny bug',
    'worker ant', 'colony', 'six legs', 'ants in the kitchen', 'ant farm',
    'carries more than its weight', 'marching in a line', 'ant killer', 'picnic pest',
    'teamwork insect', 'red ant', 'tiny insect with antennae', 'three part body',
    'crumb carrying insect', 'insect that lives underground', 'queen and workers',
    'sugar loving bug', 'pest control company', 'trail of insects', 'busy little worker',
    'strong for its size',
  ],
  tr: [
    'karınca', 'karıncalar', 'çalışkan karınca', 'küçük böcek', 'karınca yuvası', 'evde karınca',
    'haşere karınca', 'altı bacaklı', 'sırayla yürüyen', 'karınca ilacı', 'mutfakta karınca',
    'karınca istilası', 'emekçi', 'koloni', 'ağustos böceği ve karınca', 'karınca kararınca',
    'kırmızı karınca', 'kendinden ağır yük taşıyan', 'antenli küçük böcek', 'üç boğumlu gövde',
    'yerde yürüyen minik böcek', 'şekere üşüşen böcek', 'kırıntı taşıyan böcek',
    'yuvasına yiyecek taşıyan', 'toprağın altında yuva yapan', 'çok çalışan böcek',
    'kraliçesi olan böcek', 'evi böcek sardı', 'böcek ilaçlama firması', 'kışa yiyecek depolayan',
    'tek sıra giden böcekler', 'ısıran küçük böcek',
  ],
};
