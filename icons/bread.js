export const about = {
  name: { en: 'Bread', tr: 'Ekmek' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['bakery', 'loaf', 'toast'], tr: ['fırın', 'somun', 'unlu mamul', 'tost ekmeği'] },
};

export function draw() {
  return {
    body: [
      'M6.6 5H17.4A4.6 4.6 0 0 1 20 13.2V18.4A1.6 1.6 0 0 1 18.4 20H5.6A1.6 1.6 0 0 1 4 18.4V13.2A4.6 4.6 0 0 1 6.6 5z',
    ],
    details: ['M9.6 5L8 9.4M13.6 5L12 9.4M17.6 5L16 9.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'make a sandwich', 'sourdough', 'whole wheat', 'gluten free', 'sliced bread', 'from the bakery',
    'fresh from the oven', 'baguette', 'celiac', 'pastry', 'grain', 'staple food', 'bread', 'loaf',
    'toast', 'slice of bread', 'bakery', 'breakfast', 'sandwich', 'wheat', 'baked goods', 'carbs',
    'fresh bread',
  ],
  tr: [
    'sabah fırına gitmek', 'sandviç yapacağım', 'kızartılmış dilim', 'ekşi maya', 'tam buğday',
    'glutensiz var mı', 'çölyak', 'köy ekmeği', 'francala', 'simit poğaça', 'fırından yeni çıktı',
    'hamur işi', 'temel gıda', 'nimet', 'kahvaltıda yenen', 'ekmek', 'tost ekmeği', 'dilim ekmek',
    'somun', 'fırın', 'unlu mamul', 'kahvaltı', 'tost', 'sandviç', 'gluten içerir', 'taze ekmek',
    'pastane', 'buğday', 'ekmek al', 'karbonhidrat', 'gluten',
  ],
};
