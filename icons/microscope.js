import { capInset, evenRadius, ground, path, rect, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Microscope', tr: 'Mikroskop' },
  topic: 'Health',
  sectors: ['health', 'education'],
  words: {
    en: ['laboratory', 'lab', 'research', 'science'],
    tr: ['laboratuvar', 'araştırma', 'bilim', 'tahlil'],
  },
};

export function draw(p) {
  return {
    body: [rotatePath(path(rect(9, 2, 6, 11), evenRadius(p, 1.2)), -24)],
    lines: [
      ground(p, 3, 21),
      'M12.8 6.6C17 6.8 19 10 19 13.4C19 16.8 17 19.6 14.2 21',
      `M${round(5 + capInset(p))} 17.2H${round(13 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'my blood results', 'see tiny things', 'too small to see', 'pathology', 'r and d', 'scientist',
    'lab equipment', 'clinically tested', 'sample testing', 'take a closer look',
    'clinical research', 'lab results', 'microscope', 'laboratory', 'science', 'research',
    'biology', 'experiment', 'analysis', 'magnify specimen', 'lab test', 'study closely',
    'scientific', 'microbiology',
  ],
  tr: [
    'kan sonuçlarım çıktı mı', 'tahlil yaptıracağım', 'çok küçük şeyi görmek',
    'gözle görünmeyeni büyüten', 'patoloji', 'lab sonuçları', 'numune incelemesi', 'ar ge', 'arge',
    'deney aleti', 'bilim insanı', 'laboratuvar testi yapılmıştır', 'ayrıntılı inceleme',
    'büyüteçten güçlü alet', 'klinik araştırma', 'mikroskop', 'laboratuvar', 'bilim', 'araştırma',
    'inceleme', 'tahlil', 'test sonuçları', 'deney', 'biyoloji', 'yakından incelemek',
    'mikrop görmek', 'lab', 'bilimsel çalışma', 'analiz', 'fen dersi',
  ],
};
