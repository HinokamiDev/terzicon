import { capInset, movePath, round } from '#draw';

export const about = {
  name: { en: 'Onion', tr: 'Soğan' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['onion bulb', 'shallot', 'red onion'],
    tr: ['kuru soğan', 'soğan başı', 'arpacık'],
  },
};

export function draw(p) {
  const b = round(22.6 - capInset(p));
  const layer =
    'M12 7.8C12.4 10.4 17 10.2 17 13.4C17 15.8 14.8 17 12 17C9.2 17 7 15.8 7 13.4C7 10.2 11.6 10.4 12 7.8z';
  return {
    // Cut in half: layer inside layer, which no other round vegetable has.
    body: [
      'M12 1.4C12.6 6.4 21.6 6 21.6 13.2C21.6 18 17.4 20.6 12 20.6S2.4 18 2.4 13.2C2.4 6 11.4 6.4 12 1.4z',
    ],
    details: p.simple ? null : [layer],
    dots: p.simple ? [movePath(layer, 2.4, 2.8, 0.8)] : null,
    lines: [`M12 20V${b}M9 19.6L8.2 ${b}M15 19.6L15.8 ${b}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'onion', 'onions', 'shallot', 'vegetable', 'cooking ingredient', 'produce', 'greengrocer',
    'layers', 'makes you cry', 'flavoring', 'bulb', 'pantry', 'chopped onion', 'sliced onion',
    'onion rings', 'no onions please', 'red onion', 'fried onions', 'half an onion',
    'caramelized onion', 'peel the layers', 'chopping makes me cry', 'spring onion',
    'french onion soup', 'bad breath vegetable', 'burger without this', 'onion skin', 'diced',
    'saute base', 'pickled onion', 'many layers', 'scallion',
  ],
  tr: [
    'soğan', 'kuru soğan', 'sebze', 'yemeklik', 'manav', 'mutfak', 'soğan doğramak', 'gözümü yakan',
    'katman katman', 'pazar alışverişi', 'soğanlı', 'yumru sebze', 'yarım soğan', 'soğansız olsun',
    'soğan halkası', 'ağlatan sebze', 'menemen soğanlı mı', 'kırmızı soğan', 'kavrulmuş soğan',
    'soğan kokusu', 'piyaz', 'sumaklı soğan', 'köfte yanına', 'acı soğan', 'soyması zor',
    'kat kat soyulan', 'soğan kabuğu', 'soyarken ağladım', 'taze soğan',
    'yemek önce bununla başlar', 'ağzım kokar yemeyeyim', 'yahni', 'soğan çorbası',
    'yumurta boyamak kabuğuyla', 'file çuvalda satılan',
  ],
};
