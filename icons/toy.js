import { circle, round } from '#draw';

export const about = {
  name: { en: 'Toy', tr: 'Oyuncak' },
  label: { en: 'Toys', tr: 'Oyuncak' },
  topic: 'Baby and kids',
  sectors: ['baby', 'books'],
  words: { en: ['toys', 'teddy bear', 'plush'], tr: ['ayıcık', 'peluş', 'oyun'] },
  aliases: { sfSymbols: ['teddybear'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const r = 3.4 - half;
  const u = (x, a) =>
    `${round(x + r * Math.cos((a * Math.PI) / 180))} ${round(5.6 + r * Math.sin((a * Math.PI) / 180))}`;
  return {
    body: [circle(12, 13.4, 8.4)],
    lines: [
      `M${u(5.6, 102)}A${round(r)} ${round(r)} 0 1 1 ${u(5.6, -6)}`,
      `M${u(18.4, 186)}A${round(r)} ${round(r)} 0 1 1 ${u(18.4, 78)}`,
    ],
    dots: [circle(8.7, 12, 1.25), circle(15.3, 12, 1.25), circle(12, 15.4, 1.6)],
    details: p.simple ? null : ['M12 15.6V18.4'],
    selected: {
      body: [circle(12, 13.4, 8.4), circle(5.6, 5.6, 3.4), circle(18.4, 5.6, 3.4)],
      lines: null,
    },
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'toy', 'toys', 'teddy bear', 'teddy', 'plush', 'plush toy', 'stuffed animal', 'soft toy',
    'plaything', 'bear', 'cuddly toy', 'kids gift', 'keep kids busy', 'present for my niece',
    'birthday present for child', 'fluffy friend', 'something to hug', 'playtime', 'playroom',
    'for a three year old', 'nursery decor', 'bedtime bear', 'childrens games', 'furry companion',
  ],
  tr: [
    'oyuncak', 'oyuncak ayı', 'ayıcık', 'peluş', 'peluş oyuncak', 'oyun', 'oyuncaklar',
    'dolgu oyuncak', 'çocuğa hediye', 'ayı', 'yumuşak oyuncak', 'çocuklar için eğlence',
    'oyuncak reyonu', 'sarılmalık ayı', 'çocuk sıkılıyor', 'yeğenime ne alsam',
    'doğum günü hediyesi çocuk', 'uyurken sarıldığı', 'pelüş ayı', 'tüylü arkadaş', 'pofuduk',
    'bebek oyunu', 'yumuşacık ayıcık', 'kız çocuk oyuncağı', 'üç yaş için', 'çocuk odası süsü',
    'oynasın diye', 'eğlendirici', 'cici ayı', 'oyun arkadaşı',
  ],
};
