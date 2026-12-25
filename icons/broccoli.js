import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Broccoli', tr: 'Brokoli' },
  topic: 'Food and drink',
  sectors: ['food', 'health'],
  words: {
    en: ['green vegetable', 'floret', 'cruciferous'],
    tr: ['yeşil sebze', 'brokoli çiçeği', 'lifli sebze'],
  },
};

export function draw(p) {
  const florets = p.simple ? [] : ['M8 9.8A2.4 2.4 0 0 1 12 8.6', 'M13.6 9.8A2 2 0 0 1 16.6 9'];
  return {
    // The top comes last, so that its lower edge covers the edge below it.
    body: [
      path(
        [
          [6.2, 12.4, 0],
          [17.8, 12.4, 0],
          [15.6, 17.2],
          [15.6, 22],
          [8.4, 22],
          [8.4, 17.2],
        ],
        evenRadius(p, 1.2),
      ),
      'M6 14.4A4 4 0 0 1 4.2 6.8A4 4 0 0 1 8.4 3.6A4.4 4.4 0 0 1 15.6 3.6A4 4 0 0 1 19.8 6.8A4 4 0 0 1 18 14.4z',
    ],
    details: florets,
    selected: { details: [...florets, 'M3 15.2H21'] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'broccoli', 'green vegetable', 'veggie', 'vegetables', 'healthy eating', 'greens', 'florets',
    'broccoli soup', 'diet food', 'vegetarian', 'fresh produce', 'tree like vegetable',
    'steamed broccoli', 'eat your greens', 'vegan', 'high in fiber', 'cauliflower',
    'looks like a tiny tree', 'kids leave it uneaten', 'little green forest', 'gym meal side',
    'chicken rice and greens', 'brassica', 'broccolini', 'veg box', 'side dish of greens',
    'organic produce', 'meal prep', 'picky eater',
  ],
  tr: [
    'brokoli', 'yeşil sebze', 'ağaç gibi sebze', 'brokoli çorbası', 'sebze', 'diyet yemeği',
    'sağlıklı beslenme', 'yeşillik brokoli', 'vejetaryen sebze', 'haşlanmış brokoli', 'manav sebze',
    'sevmediğim sebze', 'vitaminli sebze', 'karnabahar', 'buharda sebze', 'çocuğum sebze yemiyor',
    'vegan menü', 'lif kaynağı', 'minik ağaca benzeyen', 'çocukların tabakta bıraktığı',
    'yeşil küçük orman', 'kafası kıvırcık yeşil', 'brokli', 'sebze yedirmek zor',
    'diyetisyen listesi', 'zeytinyağlı brokoli', 'fitnesçi yemeği', 'tavuk pirinç yanına',
    'organik pazar', 'kışlık yeşillik', 'sebze reyonu',
  ],
};
