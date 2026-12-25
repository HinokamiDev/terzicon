import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Bowl and chopsticks', tr: 'Çubuklu kâse' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['noodles', 'ramen', 'chopsticks', 'asian food', 'rice bowl'],
    tr: ['noodle', 'ramen', 'uzak doğu mutfağı', 'yemek çubukları'],
  },
};

export function draw(p) {
  const c = capInset(p) * 0.7;
  return {
    // The same bowl as in `soup`.
    body: ['M2 11H22C22 16.6 19 19.8 15.6 21.4H8.4C5 19.8 2 16.6 2 11z'],
    lines: [
      `M7.4 11L${round(17.6 - c)} ${round(2 + c)}`,
      `M12.8 11L${round(21.6 - c)} ${round(3.6 + c)}`,
    ],
    details: p.simple ? null : ['M2.6 14.8H21.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'noodle bowl', 'asian restaurant', 'japanese food', 'chinese food', 'pho', 'udon',
    'bowl with chopsticks', 'sushi place', 'wok', 'stir fry', 'thai food', 'korean food',
    'chinese takeaway', 'two sticks in a bowl', 'soba', 'bibimbap', 'poke bowl', 'eat with sticks',
    'wooden sticks for eating', 'sticks instead of fork', 'order noodles', 'soy sauce', 'pad thai',
    'vietnamese food', 'asian cuisine', 'dim sum', 'teriyaki', 'asian takeout',
    'cannot use chopsticks', 'food from japan',
  ],
  tr: [
    'çin yemeği', 'çubukla yemek', 'japon yemeği', 'erişte kasesi', 'asya restoranı',
    'pirinç kasesi', 'kasede noodle', 'sushi çubuğu', 'asya mutfağı', 'kore yemeği',
    'çin lokantası', 'çubuk nasıl tutulur', 'iki çubuklu kase', 'pilav kasesi', 'wok',
    'tay mutfağı', 'suşi', 'uzak doğu yemeği', 'japon restoranı', 'tahta çubukla yenen yemek',
    'çatal yerine çubuk', 'iki çubuk bir tas', 'çin böreği', 'nudul', 'noodle söyleyelim',
    'çopstik', 'chopstick', 'vietnam çorbası', 'tayland yemeği', 'ramen dükkanı',
    'asya yemekleri menüsü', 'soya sosu', 'çubukla yiyemiyorum', 'japon mutfağı',
  ],
};
