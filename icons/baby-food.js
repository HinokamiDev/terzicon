export const about = {
  name: { en: 'Baby food', tr: 'Mama' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: { en: ['bowl'], tr: ['kase', 'ek gıda', 'bebek maması', 'yemek'] },
};

export function draw() {
  return {
    body: ['M2.6 11H21.4A.6 .6 0 0 1 22 11.6C22 17 17.6 21 12 21S2 17 2 11.6A.6 .6 0 0 1 2.6 11z'],
    lines: ['M12.6 11L17.2 5.4'],
    solid: ['M16 6.6C14.8 5.4 15.4 3.4 17.2 2.4C19 1.6 20.8 3 20.4 4.8C20 6.8 17.6 7.8 16 6.6z'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'baby food', 'bowl', 'food bowl', 'weaning', 'puree', 'solid food', 'baby meal', 'feeding bowl',
    'porridge', 'baby cereal', 'dish', 'steaming bowl', 'baby starts eating', 'first foods',
    'spoon feeding', 'mashed veg', 'hot soup', 'little one wont eat', 'jar of puree',
    'starting solids', 'mush', 'warm meal', 'weaning bowl', 'mealtime',
  ],
  tr: [
    'mama', 'bebek maması', 'ek gıda', 'mama kasesi', 'kase', 'kaşık mama', 'püre', 'bebek yemeği',
    'tahıllı mama', 'bebeğe yemek', 'mama tabağı', 'buharı tüten kase', 'yemek kabı',
    'çorba kasesi', 'altı ay oldu ne yedirsem', 'bebek yemek yemiyor', 'katı gıdaya geçiş',
    'kaşıkla yedir', 'muhallebi', 'lapa', 'sebze püresi', 'kavanoz mama', 'bebeğe çorba',
    'sıcak yemek', 'karnı acıktı bebeğin', 'tas', 'çanak', 'bebek öğünü', 'mama saati',
    'üstünden duman çıkan tas',
  ],
};
