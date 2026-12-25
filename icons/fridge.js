import { path, rect } from '#draw';

export const about = {
  name: { en: 'Fridge', tr: 'Buzdolabı' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home', 'food'],
  words: {
    en: ['refrigerator', 'freezer', 'keep cold', 'cold storage'],
    tr: ['soğutucu', 'derin dondurucu', 'soğuk sakla', 'buzluk'],
  },
  aliases: { sfSymbols: ['refrigerator'] },
};

export function draw(p) {
  return {
    body: [path(rect(4.6, 2, 14.8, 20), p)],
    details: ['M4.6 9H19.4', 'M8.6 5V6.4M8.6 12V15'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'icebox', 'keeps food cold', 'stop food going bad', 'store in the fridge',
    'refrigerate after opening', 'cool place', 'two door cabinet', 'big white kitchen box',
    'fridge freezer', 'not cooling', 'fridge repair', 'mini fridge', 'minibar', 'frozen food',
    'chilled food', 'chiller', 'white goods', 'home appliance', 'large appliances', 'ice maker',
    'cold chain', 'cooling',
  ],
  tr: [
    'yiyecekler bozulmasın', 'yemekler soğuk kalsın', 'soğukta saklanır', 'soğutma',
    'soğuk muhafaza', 'serin yerde saklayın', 'buzdolabında saklayın', 'dolap bozuldu',
    'dolap soğutmuyor', 'buz yapan dolap', 'mutfaktaki büyük dolap',
    'içine yemek konan beyaz dolap', 'iki kapılı dolap', 'mutfaktaki soğuk dolap', 'no frost',
    'beyaz eşya', 'frijider', 'donmuş gıda', 'dondurulmuş ürün', 'mini bar',
    'odada buzdolabı var mı', 'ankastre buzdolabı', 'enerji sınıfı', 'buz makinesi', 'soğuk zincir',
  ],
};
