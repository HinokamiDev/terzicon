import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Vase', tr: 'Vazo' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['flower vase', 'home decor', 'vase with flowers'],
    tr: ['çiçek vazosu', 'dekoratif vazo', 'dekorasyon'],
  },
};

export function draw(p) {
  return {
    body: [
      'M9.4 11C9.4 13 5.4 13.4 5.4 17C5.4 19.4 6.6 21 8.4 22H15.6C17.4 21 18.6 19.4 18.6 17C18.6 13.4 14.6 13 14.6 11z',
    ],
    solid: [
      'M9 1.8L10.8 3L12 1.6L13.2 3L15 1.8V4.2A3 3 0 0 1 9 4.2z',
      'M12.4 10.2C12.4 7.6 14.4 6.2 17.8 6.2C17.8 9 15.8 10.2 12.4 10.2z',
    ],
    lines: ['M12 11.6V6.4', `M${round(8 + capInset(p))} 11.4H${round(16 - capInset(p))}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'vase', 'glass vase', 'ceramic vase', 'flower pot for bouquet', 'where to put flowers',
    'thing that holds flowers', 'table centerpiece', 'ornament', 'decorative object',
    'home accessories', 'decor items', 'interior styling', 'bouquet holder', 'urn', 'tall vessel',
    'narrow neck vessel', 'dried flower vase', 'decorate my room', 'living room decor', 'gift vase',
    'fresh flowers at home',
  ],
  tr: [
    'vazo', 'cam vazo', 'seramik vazo', 'porselen vazo', 'çiçeklik', 'çiçekleri nereye koyayım',
    'gelen buketi koyacak kap', 'içine çiçek konan şey', 'masa süsü', 'salon süsü', 'ev aksesuarı',
    'dekoratif obje', 'süs eşyası', 'biblo ve vazo', 'konsol üstü süs', 'dar boyunlu kap',
    'uzun süs kabı', 'çiçek koymalık', 'hediyelik vazo', 'ev dekorasyonu', 'dekoratif ürünler',
    'aksesuar reyonu', 'salonu güzelleştirmek istiyorum', 'yapay çiçek vazosu', 'kuru çiçek vazosu',
    'masaya çiçek',
  ],
};
