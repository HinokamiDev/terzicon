import { circle, round } from '#draw';

export const about = {
  name: { en: 'Baby', tr: 'Bebek' },
  topic: 'Baby and kids',
  sectors: ['baby', 'health'],
  words: { en: ['newborn', 'infant'], tr: ['yenidoğan', 'bebek ürünleri', '0-2 yaş'] },
};

export function draw(p) {
  return {
    body: [circle(12, 13, 9)],
    details: ['M8.8 16.4A4 4 0 0 0 15.2 16.4'],
    dots: [circle(8.6, 12.4, 1.3), circle(15.4, 12.4, 1.3)],
    lines: [`M9.4 7.2C11.6 7.2 12.6 5.4 11.6 ${round(2 + p.weight / 2)}`],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'baby', 'infant', 'newborn', 'baby products', 'baby face', 'babies', 'little one', 'baby care',
    'baby section', 'toddler', 'child', 'for my baby', 'new parent', 'baby shower gift',
    'just had a baby', 'six months old', 'bundle of joy', 'bub', 'tot', 'smiling little face',
    'nursery', 'first year', 'grandchild', 'gift for newborn',
  ],
  tr: [
    'bebek', 'yenidoğan', 'bebek ürünleri', 'bebek reyonu', 'süt çocuğu', 'sıfır iki yaş',
    'bebek yüzü', 'küçük çocuk', 'minik', 'yeni doğan hediyesi', 'anne bebek', 'çocuk güvenliği',
    'bebeğim için', 'bebek bakımı', 'kundak bebeği', 'doğum hediyesi arıyorum', 'altı aylık oğlum',
    'yeni anne oldum', 'torunum oldu', 'kucağıma aldım', 'bebiş', 'sabi', 'ufaklık',
    'gülen küçük yüz', 'tek tutam saçlı yüz', 'küçükler için', 'sıfır üç ay', 'üç kilo doğdu',
    'çocuğum oldu', 'bebekler için ne var', 'ağlayan ufaklık',
  ],
};
