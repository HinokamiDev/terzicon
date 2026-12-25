import { around, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Thinking', tr: 'Düşünen kişi' },
  topic: 'Contact',
  sectors: ['education', 'software'],
  words: {
    en: ['thought bubble', 'idea', 'consider'],
    tr: ['düşünce balonu', 'düşünmek', 'fikir'],
  },
};

/** The bubble is bumpy all around; a flat base would make it a cloud in the sky. */
export function draw(p) {
  const bumps = around(7, (a) => [
    round(14.2 + 6.6 * Math.cos(a + Math.PI / 7)),
    round(7.6 + 4.6 * Math.sin(a + Math.PI / 7)),
  ]);
  return {
    body: [
      `M${bumps[6].join(' ')}` + bumps.map((q) => `A3.5 3.5 0 0 1 ${q.join(' ')}`).join('') + 'z',
    ],
    solid: [
      circle(5.2, 15.2, 2.6),
      path(
        [
          [2, 22, 0.4],
          [2, 18.8, { radius: 3 }],
          [10.6, 18.8, { radius: 3 }],
          [10.6, 22, 0.4],
        ],
        evenRadius(p, 1.4),
      ),
      circle(10.4, 15.6, 1.3),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'thinking', 'thought bubble', 'think', 'let me think', 'wondering', 'hmm', 'idea', 'consider',
    'reflect', 'daydream', 'imagine', 'not sure yet', 'undecided', 'thoughts', 'what do you think',
    'opinion', 'mindset', 'person thinking', 'deep in thought', 'cannot decide', 'second thoughts',
    'cloud above the head', 'man with a bubble', 'ponder', 'brainstorm', 'overthinking',
    'what should i buy', 'help me choose', 'empathy map', 'contemplate', 'reasoning',
  ],
  tr: [
    'düşünen kişi', 'düşünce balonu', 'düşünmek', 'bir düşüneyim', 'düşünüyorum', 'hımm', 'fikir',
    'hayal kurmak', 'kararsızım', 'emin değilim', 'aklımda', 'aklından geçen', 'sen ne dersin',
    'görüşün ne', 'dalıp gitmek', 'düşünceli', 'iç ses', 'kafa yormak', 'merak ediyorum',
    'karar veremedim', 'ne yapsam acaba', 'aklıma takıldı', 'kafasında balon olan adam',
    'başının üstünde bulut', 'çizgi romandaki düşünce bulutu', 'tefekkür', 'mütalaa', 'tasavvur',
    'ne alsam bilemedim', 'kafam karıştı', 'beyin fırtınası', 'empati haritası', 'içinden konuşmak',
    'psikolojik danışmanlık', 'zihnindekiler',
  ],
};
