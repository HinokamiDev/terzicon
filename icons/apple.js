export const about = {
  name: { en: 'Apple', tr: 'Elma' },
  topic: 'Food and drink',
  sectors: ['food', 'health'],
  words: {
    en: ['fruit', 'healthy food', 'greengrocer', 'fresh'],
    tr: ['meyve', 'sağlıklı beslenme', 'manav', 'taze'],
  },
};

export function draw() {
  return {
    body: [
      'M12 7.4C10.6 6.6 9.2 6 7.6 6C4.4 6 2.8 8.8 2.8 12.2C2.8 17 5.8 22 8.8 22C10.2 22 10.8 21.2 12 21.2S13.8 22 15.2 22C18.2 22 21.2 17 21.2 12.2C21.2 8.8 19.6 6 16.4 6C14.8 6 13.4 6.6 12 7.4z',
    ],
    solid: ['M12.2 5.4C12.2 3.2 13.8 1.8 16.2 1.8C16.2 4 14.6 5.4 12.2 5.4z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'something healthy to eat', 'lose weight', 'dietitian', 'nutritionist', 'one a day',
    'grows on a tree', 'green apple', 'fruit and veg', 'round and red', 'natural', 'cider', 'apple',
    'red apple', 'fruit', 'fresh fruit', 'healthy snack', 'nutrition', 'diet', 'produce', 'orchard',
    'healthy', 'snack', 'organic', 'teacher apple', 'apple juice', 'fresh apple', 'vitamins',
    'eat healthy', 'sour apple', 'granny smith', 'apple flavor', 'green fruit', 'tart apple',
    'apple scent', 'crisp apple', 'diet fruit', 'apple green',
  ],
  tr: [
    'günde bir tane yiyin', 'sağlıklı bir şey yemek', 'kilo vermek istiyorum', 'diyetisyen',
    'beslenme uzmanı', 'ağaçtan toplanan', 'yeşil elma', 'dalından taze', 'kırmızı yuvarlak yenen',
    'meyve sebze reyonu', 'sirkesi yapılan', 'ara öğün', 'doğal ürün', 'elma', 'kırmızı elma',
    'meyve', 'taze meyve', 'manav', 'sağlıklı atıştırmalık', 'diyet', 'beslenme', 'c vitamini',
    'öğretmene elma', 'saplı yaprağıyla meyve', 'organik', 'meyve reyonu', 'vitamin', 'sağlık',
    'elma meyvesi', 'diyet meyvesi', 'manav elma', 'elma suyu', 'sulu elma', 'amasya elması',
    'taze meyve elma', 'ısırmalık meyve', 'ekşi elma', 'mayhoş elma', 'elma yeşili', 'yeşil meyve',
    'ekşi meyve', 'elma aroması', 'yeşil elma kokusu', 'taze elma', 'diyet elması', 'ferah aroma',
    'yeşil elma tadı', 'ekşi',
  ],
};
