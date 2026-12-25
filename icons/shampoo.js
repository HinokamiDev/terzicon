import { capInset, drop, evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Shampoo', tr: 'Şampuan' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'home'],
  words: {
    en: ['pump bottle', 'liquid soap', 'shower gel', 'conditioner'],
    tr: ['pompalı şişe', 'sıvı sabun', 'duş jeli', 'saç kremi'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4.6, 10.4, 14.8, 11.6), evenRadius(p, 2.8))],
    solid: [path(rect(9, 7.4, 6, 3.2), evenRadius(p, 0.6))],
    lines: [
      'M12 7.6V4',
      line(
        [
          [16 - capInset(p), 2 + p.weight / 2],
          [8.4, 2 + p.weight / 2],
          [6.4, 5.4],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    dots: [drop(12, 13, 1.05)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hair wash', 'shampoo bottle', 'body wash', 'soap dispenser', 'hand soap', 'push pump',
    'lotion dispenser', 'bath products', 'toiletries', 'hand sanitizer', 'sanitiser',
    'personal care', 'wash my hair', 'anti dandruff', 'baby shampoo', 'body lotion',
    'foaming cleanser', 'bath and body', 'dispenser bottle', 'haircare products',
  ],
  tr: [
    'şampuan şişesi', 'saç yıkama', 'duş ürünü', 'banyo ürünleri', 'kişisel bakım', 'el sabunu',
    'pompalı sabunluk', 'basmalı şişe', 'üstten basınca akıyor', 'losyon pompası', 'vücut şampuanı',
    'duş köpüğü', 'yüz yıkama köpüğü', 'dezenfektan', 'el antiseptiği', 'saçım kirli',
    'saç banyosu', 'kepek şampuanı', 'bebek şampuanı', 'vücut losyonu', 'sıvı temizleyici',
    'banyo malzemesi', 'pompalı kozmetik', 'buklet malzemesi', 'saç bakım ürünü', 'yıkanmak',
  ],
};
