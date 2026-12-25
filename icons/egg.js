import { circle } from '#draw';

export const about = {
  name: { en: 'Egg', tr: 'Yumurta' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['fried egg', 'breakfast', 'omelette'],
    tr: ['sahanda yumurta', 'kahvaltı', 'omlet'],
  },
};

export function draw() {
  return {
    body: [
      'M9.6 2.6C13 2 14.6 4.6 17.4 5.4C20.6 6.3 22.4 9 21.8 12.4C21.3 15.2 18.6 15.8 17.4 18C15.8 20.8 13 22.4 9.6 21.6C6.6 20.9 6.4 18 4.4 15.8C2.4 13.6 1.6 11.4 2.4 8.6C3.4 5 6.2 3.2 9.6 2.6z',
    ],
    dots: [circle(11.2, 11.4, 3.6)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'breakfast included', 'comes from chicken', 'white with yellow middle', 'boiled egg',
    'scrambled eggs', 'free range eggs', 'egg allergy', 'hens', 'bed and breakfast meal', 'poached',
    'egg in a pan', 'fried egg', 'sunny side up', 'breakfast', 'cooked egg', 'egg yolk',
    'breakfast menu', 'food', 'eggs over easy', 'morning meal', 'diner', 'egg dish', 'whole egg',
    'eggs', 'raw egg', 'chicken egg', 'dairy aisle', 'contains egg', 'allergen', 'grocery',
    'easter egg', 'hatch', 'eggshell',
  ],
  tr: [
    'sabah ne yesem', 'kahvaltı dahil', 'tavuğun yaptığı', 'tavadaki beyaz ve sarı',
    'ortası sarı yuvarlak', 'rafadan', 'haşlanmış yumurta', 'menemen', 'köy yumurtası',
    'gezen tavuk', 'yumurta alerjisi', 'protein', 'serpme kahvaltı', 'onlu yumurta',
    'sahanda yumurta', 'kırılmış yumurta', 'göz yumurta', 'pişmiş yumurta', 'kahvaltı',
    'yumurta kızartması', 'sarısı ortada', 'kahvaltı menüsü', 'tereyağlı yumurta', 'brunch',
    'sıcak kahvaltı', 'yumurta pişir', 'güneş gibi sarı', 'kahvaltı tabağı', 'kabuklu yumurta',
    'çiğ yumurta', 'tavuk yumurtası', 'oval beyaz şey', 'kahvaltılık', 'alerjen yumurta',
    'yumurta içerir', 'gıda', 'süpermarket', 'paskalya yumurtası', 'kuluçka', 'yumurta al',
  ],
};
