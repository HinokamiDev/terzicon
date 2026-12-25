import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Snail', tr: 'Salyangoz' },
  topic: 'Weather and nature',
  sectors: ['food', 'cosmetics'],
  words: {
    en: ['slow', 'slow mode', 'escargot', 'slug'],
    tr: ['yavaş', 'yavaş mod', 'kabuklu hayvan', 'sümüklü böcek'],
  },
};

// The shell is one line that winds inwards; small drawings leave out the last turn.
export function draw(p) {
  const y = round(21.6 - p.weight / 2);
  const foot = `M${round(2 + capInset(p))} ${y}H16.4C18.8 ${y} 19.8 19.4 19.8 17V12`;
  const coil = p.simple
    ? 'A4.7 4.7 0 0 1 9.6 12.6A2.3 2.3 0 0 1 9.6 8'
    : 'A5.2 5.2 0 0 1 9.6 13.6A3.5 3.5 0 0 1 9.6 6.6A1.9 1.9 0 0 1 9.6 10.4';
  return {
    lines: [foot, `M14.4 16.8H9.6A6.8 6.8 0 0 1 9.6 3.2${coil}`],
    solid: [circle(19.8, 11.6, 1.7)],
    fineLines: ['M19.4 11.2L17.8 7.4M20.2 11.2L21.4 7.4'],
    selected: { body: [circle(9.6, 10, 7.6)], details: [`M9.6 3.2${coil}`], lines: [foot] },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'snail', 'slow', 'slow mode', 'slow speed', 'slug', 'sluggish', 'escargot', 'low speed',
    'slowdown', 'garden animal', 'mollusk', 'taking forever', 'snail mucin', 'slow connection',
    'why is it so slow', 'spiral shell', 'take it easy', 'page wont load', 'post is so late',
    'comes out after rain', 'leaves a slimy trail', 'house on its back', 'curly shell',
    'at a snails pace', 'eats my lettuce', 'slow food', 'dragging along', 'crawling traffic',
    'no rush',
  ],
  tr: [
    'salyangoz', 'yavaş', 'yavaşlık', 'kabuklu hayvan', 'sümüklü böcek', 'ağır ilerleme',
    'yavaş mod', 'internet çok yavaş', 'hızı düşür', 'spiral kabuk', 'bahçe hayvanı',
    'antenli hayvan', 'yavaş yavaş', 'düşük hız', 'kaplumbağa hızı', 'salyangoz özü',
    'neden bu kadar yavaş', 'evini sırtında taşıyan', 'salyangoz kremi',
    'sayfa bir türlü açılmıyor', 'kargo çok geç geldi', 'yağmurdan sonra çıkan',
    'duvarda iz bırakan', 'kabuğu kıvrımlı böcek', 'evi sırtında gezen', 'helezon', 'eskargo',
    'sümüklüböcek', 'ağırdan almak', 'acelesi olmayan', 'marulumu yiyen', 'trafik adım adım',
    'snail krem',
  ],
};
