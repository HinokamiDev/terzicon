import { circle, ellipse } from '#draw';

export const about = {
  name: { en: 'Olive', tr: 'Zeytin' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['olive oil', 'brined', 'olives'], tr: ['zeytinyağı', 'kahvaltılık', 'salamura'] },
};

export function draw() {
  return {
    body: [ellipse(8, 6.2, -45, 10, 14)],
    dots: [circle(12.8, 11.2, 1.9)],
    solid: ['M14.4 7.6C14.4 4 17 2 22 2C22 6.8 19.4 9 15.8 9z'],
    lines: [],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'olive', 'olives', 'green olive', 'olive oil', 'olive branch', 'mediterranean', 'appetizer',
    'pitted olive', 'brine', 'olive harvest', 'martini garnish', 'tapas', 'food',
    'on a cheese plate', 'small salty thing with stone', 'floating in a martini', 'kalamata',
    'extra virgin', 'cold pressed', 'tapenade', 'peace branch', 'greek salad topping', 'brine jar',
    'deli counter', 'oil press',
  ],
  tr: [
    'zeytin', 'yeşil zeytin', 'zeytin dalı', 'kahvaltılık zeytin', 'zeytinyağı', 'akdeniz mutfağı',
    'meze', 'çekirdekli zeytin', 'salamura', 'zeytinlik', 'zeytin hasadı', 'yağlık', 'siyah zeytin',
    'akdeniz', 'gıda', 'sabah sofrasında olmazsa olmaz', 'peynirin yanındaki',
    'küçük siyah yuvarlak kahvaltıda', 'ezmesi yapılan', 'gemlik zeytini', 'sele zeytini',
    'çizik zeytin', 'zeytin ezmesi', 'zeytinci', 'yağhane', 'soğuk sıkım', 'sızma', 'barış dalı',
    'kürdana takılan',
  ],
};
