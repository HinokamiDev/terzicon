import { circle, evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Perfume', tr: 'Parfüm' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['fragrance', 'scent', 'cologne', 'spray bottle'],
    tr: ['koku', 'kolonya', 'sprey şişesi', 'esans'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4, 10, 13.6, 12), evenRadius(p, 2.6))],
    solid: [
      path(rect(7.6, 4.2, 6.4, 4.4), evenRadius(p, 0.9)),
      circle(18.2, 5.4, 1.15),
      circle(21.2, 3.4, 1.05),
      circle(21.2, 7.4, 1.05),
    ],
    details: p.simple ? ['M8.4 16H13.2'] : [path(rect(8, 13.6, 5.6, 4.6), noRadius(p))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'smell nice', 'want to smell good', 'sprayed on the neck', 'gift for partner', 'aftershave',
    'long lasting scent', 'essence', 'eau de parfum', 'perfume tester', 'bottle you spray',
    'woody scent', 'perfume', 'fragrance', 'cologne', 'scent bottle', 'spray bottle',
    'eau de toilette', 'beauty', 'cosmetics', 'perfumery', 'spritz', 'scent notes', 'body spray',
  ],
  tr: [
    'güzel kokmak istiyorum', 'sevgilime ne alsam', 'sıkılan şişe', 'boyna sıkılan', 'kalıcı koku',
    'erkek kokusu', 'kadın kokusu', 'aroma', 'rayiha', 'ıtır', 'lavanta', 'odunsu koku', 'edp edt',
    'hediye seti', 'tester', 'ter kokusu', 'parfüm', 'koku şişesi', 'kolonya', 'esans', 'deodorant',
    'fısfıs şişe', 'güzel koku', 'parfüm sık', 'koku notaları', 'kozmetik şişe', 'parfümeri',
    'hediyelik parfüm', 'oda kokusu', 'tester koku',
  ],
};
