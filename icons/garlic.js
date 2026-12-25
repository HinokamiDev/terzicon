export const about = {
  name: { en: 'Garlic', tr: 'Sarımsak' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['garlic bulb', 'garlic clove', 'garlic head'],
    tr: ['sarmısak', 'sarımsak başı', 'diş sarımsak'],
  },
};

export function draw() {
  return {
    body: [
      'M9.8 1.8C10.2 4.8 9.6 6.4 7 8.2C3.6 10.4 2 12.8 2 15.8C2 19.2 4.4 21.4 7.6 21.4C8.6 21.4 9.4 21.2 10 21C11.2 21.8 12.8 21.8 14 21C14.6 21.2 15.4 21.4 16.4 21.4C19.6 21.4 22 19.2 22 15.8C22 12.8 20.4 10.4 17 8.2C14.4 6.4 13.8 4.8 14.2 1.8z',
    ],
    details: ['M11.2 8.6C7.8 12 7.4 16.6 9.8 21M12.8 8.6C16.2 12 16.6 16.6 14.2 21'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'garlic', 'garlic clove', 'bulb', 'seasoning', 'flavoring', 'cooking ingredient', 'produce',
    'garlicky', 'pantry', 'vegetable', 'crushed garlic', 'garlic sauce', 'keeps vampires away',
    'bad breath', 'garlic bread', 'two cloves', 'natural antibiotic', 'minced garlic',
    'makes your breath smell', 'for lowering blood pressure', 'smaller than an onion white',
    'peel the cloves', 'garlic press', 'aioli', 'black garlic', 'garlic powder', 'dracula hates it',
    'tzatziki', 'braid of garlic', 'home remedy for colds',
  ],
  tr: [
    'sarımsak', 'sarmısak', 'diş sarımsak', 'lezzet verici', 'manav', 'mutfak', 'sarımsaklı',
    'sarımsak kokusu', 'sebze', 'doğal antibiyotik', 'yemek malzemesi', 'beyaz baş',
    'bir baş sarımsak', 'iki diş sarımsak', 'ezilmiş sarımsak', 'sarımsaklı yoğurt', 'ağzım koktu',
    'vampirleri kovan', 'ağzı kokutan', 'yemeğe koku veren', 'tansiyonu düşüren',
    'soğana benzeyen küçük', 'dişlerine ayrılan baş', 'kastamonu sarımsağı', 'taşköprü', 'sarmusak',
    'siyah sarımsak', 'sarımsak tozu', 'sarımsak ezeceği', 'sarımsaklı ekmek', 'cacık',
    'paçaya konan', 'nazara karşı asılan',
  ],
};
