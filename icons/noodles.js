import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Noodles', tr: 'Erişte' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['ramen', 'udon', 'lifted noodles'], tr: ['noodle', 'ramen', 'çin makarnası'] },
};

export function draw(p) {
  const c = capInset(p);
  const strand = (x) => `M${x} 8C${round(x - 1.8)} 10.4 ${round(x + 1.8)} 13 ${x} 16`;
  return {
    // The noodles hang from the chopsticks; in the bowl with chopsticks there is no food.
    body: ['M2 15H22C21.6 18.2 20 20.6 17.4 22H6.6C4 20.6 2.4 18.2 2 15z'],
    lines: [
      `M${round(2 + c)} 8L${round(22 - c)} 7.4`,
      `M${round(2 + c)} 4.4L${round(22 - c)} ${round(1.6 + c)}`,
      ...(p.simple ? [7, 12] : [6, 10, 14]).map(strand),
    ],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'noodles', 'ramen', 'udon', 'instant noodles', 'noodle soup', 'cup noodles', 'chow mein',
    'pad thai', 'asian food', 'slurp', 'chopsticks lifting noodles', 'noodle bar',
    'stir fried noodles', 'egg noodles', 'chinese food', 'quick lunch', 'just add hot water',
    'long strands on sticks', 'chinese takeaway', 'japanese soup', 'vermicelli', 'wok', 'indomie',
    'lo mein', 'eat with chopsticks', 'pull up with chopsticks', 'ramen shop', 'student dinner',
  ],
  tr: [
    'erişte', 'noodle', 'ramen', 'hazır noodle', 'çin eriştesi', 'çubukla erişte', 'sebzeli noodle',
    'tavuklu noodle', 'uzak doğu yemeği', 'asya mutfağı', 'erişte çorbası', 'ev eriştesi',
    'höpürdeterek yenen', 'bardakta noodle', 'soslu erişte', 'uzun ince hamur', 'çubuktan sarkan',
    'öğrenci yemeği', 'sıcak su dök ye', 'uzun uzun çekilen', 'çubukla yenen makarna', 'nudıl',
    'nodıl', 'nudul', 'rameen', 'şehriye gibi uzun', 'çin lokantası', 'japon çorbası',
    'kesme makarna', 'kaseden uzayan teller',
  ],
};
