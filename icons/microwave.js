import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Microwave', tr: 'Mikrodalga' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['oven', 'heat up', 'reheat'],
    tr: ['fırın', 'ısıt', 'yemek ısıtma', 'ankastre fırın'],
  },
  aliases: { sfSymbols: ['microwave'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 4.6, 20, 14.8), p)],
    details: ['M16.2 4.6V19.4', 'M5.8 13.4C7.4 11 9 15 12.6 11.6'].slice(0, p.simple ? 1 : 2),
    dots: [circle(19, 9, 1.05), circle(19, 12.4, 1.05)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'my food got cold', 'heat leftovers', 'leftovers', 'make popcorn', 'ready in two minutes',
    'box with spinning plate', 'ready meal', 'small kitchen appliance', 'thaw', 'kitchenette',
    'zap food', 'toaster oven', 'microwave', 'microwave oven', 'reheat', 'heat food',
    'kitchen appliance', 'cooking', 'appliance', 'microwave safe', 'warm up', 'oven', 'nuke',
    'kitchen',
  ],
  tr: [
    'yemeğim soğudu', 'dünkü yemeği ısıtmak', 'iki dakikada sıcak', 'patlamış mısır yapmak',
    'düğmeli kutu fırın', 'içinde tabak dönen', 'odada mikrodalga var mı', 'donmuş yemeği çöz',
    'mutfağa küçük alet', 'bip diye öten fırın', 'mikro dalga', 'hızlı ısıt', 'ısıtıcı',
    'mikrodalga', 'mikrodalga fırın', 'mutfak aleti', 'ısıtmak', 'yemek ısıt', 'buz çözme',
    'hazır yemek ısıtma', 'küçük ev aleti', 'mutfak', 'pişirme', 'mikrodalgaya uygun',
    'kapaklı fırın', 'defrost', 'elektronik eşya', 'fırınlama',
  ],
};
