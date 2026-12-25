export const about = {
  name: { en: 'Chef', tr: 'Aşçı' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['cook', 'chef hat', 'chef recommends', 'kitchen staff'],
    tr: ['şef', 'aşçı şapkası', 'şefin önerisi', 'mutfak ekibi'],
  },
};

export function draw() {
  return {
    body: [
      'M5.8 13.8A4.6 4.6 0 0 1 6.6 5A5.9 5.9 0 0 1 17.4 5A4.6 4.6 0 0 1 18.2 13.8V20.4A1.4 1.4 0 0 1 16.8 21.8H7.2A1.4 1.4 0 0 1 5.8 20.4z',
    ],
    details: ['M5.8 17.2H18.2'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'puffy white hat', 'who is cooking', 'what to cook tonight', 'learn to cook', 'head chef',
    'cooking class', 'kitchen', 'tall white hat', 'master chef', 'dish of the day', 'hiring a cook',
    'chef hat', 'toque', 'chef', 'cook', 'cooking', 'recipes', 'culinary', 'chefs choice',
    'restaurant', 'gastronomy', 'homemade', 'kitchen staff', 'make food', 'line cook',
    'restaurant chef', 'baker cook',
  ],
  tr: [
    'ahçı', 'kim pişiriyor', 'mutfaktaki usta', 'usta eller', 'beyaz kabarık şapka',
    'bugün ne pişirsem', 'yemek yapmayı öğren', 'evde yemek', 'günün menüsü', 'tarif bul',
    'catering', 'toplu yemek', 'akşama ne yapsam', 'aşçı aranıyor', 'ustanın tavsiyesi',
    'aşçı şapkası', 'aşçı', 'şef', 'mutfak', 'yemek tarifi', 'tarifler', 'yemek yapmak',
    'restoran mutfağı', 'gastronomi', 'şefin önerisi', 'beyaz uzun şapka', 'pişirme', 'yemek kursu',
    'ev yapımı', 'mutfakta', 'aşçıbaşı', 'aşçı şapkalı', 'yemek pişiren', 'mutfak şefi',
    'mutfak personeli', 'aşçılık', 'restoran şefi', 'ev yemeği yapan', 'yemek tarifi veren',
  ],
};
