import { capInset, circle, evenRadius, line, maxRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Budget', tr: 'Bütçe' },
  topic: 'Payment',
  sectors: ['finance'],
  words: {
    en: ['spending plan', 'cash envelope', 'set money aside', 'allowance'],
    tr: ['harcama planı', 'para ayır', 'harçlık', 'ödenek', 'zarf usulü'],
  },
};

/** Banknote in an open envelope: money set aside for one purpose. */
export function draw(p) {
  const half = p.weight / 2;
  const low = round(9.4 - capInset(p));
  return {
    body: [
      path(
        [
          [2, 9, 0.5],
          [12, 16, 0.5],
          [22, 9, 0.5],
          [22, 22],
          [2, 22],
        ],
        evenRadius(p, 2),
      ),
    ],
    lines: [
      line(
        [
          [5.4 + half, low],
          [5.4 + half, 2 + half],
          [18.6 - half, 2 + half],
          [18.6 - half, low],
        ],
        maxRadius(p, 1.6),
      ),
    ],
    solid: [circle(12, 8.4, 2.4)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'budget', 'monthly budget', 'spending plan', 'how much can i spend', 'set money aside',
    'cash envelope', 'household budget', 'plan my expenses', 'spending limit', 'travel budget',
    'budget planner', 'stay within budget', 'allowance', 'money in an envelope', 'project budget',
    'manage my money', 'running out of money', 'make ends meet', 'split my paycheck',
    'cut my spending', 'rent food bills money', 'set a budget', 'whats your budget', 'funds left',
    'wedding budget', 'cash stuffing', 'petty cash', 'live within my means',
  ],
  tr: [
    'bütçe', 'aylık bütçe', 'harcama planı', 'ne kadar harcayabilirim', 'para ayır',
    'zarftaki para', 'ev bütçesi', 'giderleri planla', 'harcama limiti', 'tatil bütçesi',
    'bütçemi aştım', 'bütçeme uygun', 'harçlık', 'ödenek', 'para yönetimi', 'zarf usulü birikim',
    'proje bütçesi', 'ay sonunu getirmek', 'param yetmiyor', 'elimdeki parayı böl',
    'ay başında kenara koy', 'masrafları kısmak istiyorum', 'kira mutfak fatura ayrımı',
    'ayağını yorganına göre uzat', 'içinde para olan zarf', 'büdçe', 'maaşı bölüştür',
    'bütçe oluştur', 'bütçenizi seçin', 'gelir gider dengesi', 'harcırah', 'tahsisat',
    'ne kadarı kaldı', 'düğün bütçesi',
  ],
};
