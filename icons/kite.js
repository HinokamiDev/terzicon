import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Kite', tr: 'Uçurtma' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: {
    en: ['fly a kite', 'wind toy'],
    tr: ['rüzgârda uçur', 'çocuk oyuncağı', 'bahar şenliği'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [21.8, 2.2, 0.6],
          [19.4, 12.4, 0.6],
          [9, 15, 0.6],
          [11.6, 4.6, 0.6],
        ],
        evenRadius(p, 1),
      ),
    ],
    details: ['M21.6 2.4L9 15M11.6 4.6L19.4 12.4'],
    lines: [
      `M9 15C6.4 15.4 7.6 18.8 5 19S3.6 20.2 ${round(2.7 + capInset(p) * 0.5)} ${round(21.4 - capInset(p) * 0.6)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'kite', 'fly a kite', 'kite flying', 'windy', 'soar', 'glide', 'diamond kite', 'kite festival',
    'outdoor play', 'wind toy', 'spring', 'childhood', 'string toy', 'paper thing on a string',
    'flies on a string', 'let go of the string', 'spool of string', 'make a kite workshop',
    'childrens festival', 'kite runner', 'diamond with a tail', 'beach day toy', 'breezy day',
    'kitesurfing', 'light as air',
  ],
  tr: [
    'uçurtma', 'uçurtma uçurmak', 'rüzgarlı hava', 'kuyruklu uçurtma', 'çocuk eğlencesi',
    'gökyüzünde süzülen', 'baklava şekli ipli', 'rüzgar', 'bahar', 'uçurtma şenliği',
    'ipli oyuncak', 'süzülmek', 'açık hava oyunu', 'piknik', 'özgürlük hissi',
    'çocuğu dışarı çıkarmak', 'havada uçan kağıt', 'ipin ucunda uçan', 'iple tutulan kağıt kuş',
    'çıtalı kağıt', 'kuyruklu havada duran', 'şeytan uçurtması', 'uçurtma ipi', 'uçurtma yapımı',
    'uçurtma atölyesi', 'çocuk şenliği', 'ipini bırakmak', 'uçurtma avcısı', 'deltoid', '23 nisan',
    'ipi koptu uçtu',
  ],
};
