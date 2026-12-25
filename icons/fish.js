import { circle } from '#draw';

export const about = {
  name: { en: 'Fish', tr: 'Balık' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['seafood', 'fishing', 'fishmonger'],
    tr: ['deniz ürünü', 'balıkçı', 'balık yemeği'],
  },
  aliases: { sfSymbols: ['fish'] },
};

export function draw(p) {
  return {
    body: [
      'M2 12C4.4 7.8 7.8 5.4 11.4 5.4C14.6 5.4 16.8 7.2 18.2 9.4L20.6 7C21.1 6.5 22 6.9 22 7.6V16.4C22 17.1 21.1 17.5 20.6 17L18.2 14.6C16.8 16.8 14.6 18.6 11.4 18.6C7.8 18.6 4.4 16.2 2 12z',
    ],
    dots: [circle(7.6, 11, 1.3)],
    details: p.simple ? null : ['M12.2 8.6A5.4 5.4 0 0 1 12.2 15.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lives in water', 'has fins', 'go fishing', 'salmon', 'tuna', 'grilled fish', 'fish market',
    'fish and chips', 'goldfish', 'fish allergy', 'omega 3', 'pet fish', 'fish', 'seafood',
    'fishing', 'aquarium', 'pisces', 'marine animal', 'fish dish', 'fishmonger', 'angling',
    'ocean life', 'sea animal', 'fresh fish',
  ],
  tr: [
    'suda yaşayan', 'yüzgeçli hayvan', 'pullu hayvan', 'balığa çıkmak', 'balık ekmek', 'somon',
    'hamsi', 'levrek çipura', 'ızgara balık', 'balık pazarı', 'balık yağı omega', 'akvaryum balığı',
    'balık alerjisi', 'rakı sofrası', 'balık reyonu', 'balık', 'deniz balığı', 'taze balık',
    'balıkçı', 'balık yemeği', 'deniz ürünleri', 'akvaryum', 'balık tutmak', 'olta', 'balık burcu',
    'su hayvanı', 'balık restoranı', 'deniz canlısı', 'kuyruklu balık', 'balık satışı',
  ],
};
