import { circle, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Oven', tr: 'Fırın' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home', 'food'],
  words: {
    en: ['stove', 'cooker', 'bake', 'built in oven'],
    tr: ['ocak', 'ankastre', 'set üstü ocak', 'fırında pişir'],
  },
  aliases: { sfSymbols: ['oven'] },
};

export function draw(p) {
  return {
    body: [path(rect(3, 2, 18, 20), p)],
    details: ['M3 8.4H21', path(rect(7, 12, 10, 6), noRadius(p))],
    dots: p.simple ? null : [7.4, 12, 16.6].map((x) => circle(x, 5.7, 0.95)),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bake a cake', 'roast', 'roasting', 'cooktop', 'hob', 'range', 'kitchen appliance',
    'home appliance', 'white goods', 'preheat', 'heat food', 'cook at home', 'oven baked',
    'glass door cooker', 'electric oven', 'gas stove', 'baking time', 'what temperature',
    'oven repair', 'kitchen range',
  ],
  tr: [
    'ankastre fırın', 'mini fırın', 'elektrikli fırın', 'mutfak ocağı', 'camlı kapaklı pişirici',
    'içinde yemek pişen', 'kek pişir', 'börek pişir', 'ekmek pişir', 'yemek pişir', 'ısıt',
    'fırını yak', 'yemeği ısıtmak istiyorum', 'kaç derecede pişer', 'pişirme süresi',
    'pişirme derecesi', 'beyaz eşya', 'mutfak aletleri', 'kuzine', 'dört gözlü ocak',
    'fırında yemek', 'fırınlanmış', 'fırına ver', 'fırınım bozuldu', 'tepsi yemeği',
  ],
};
