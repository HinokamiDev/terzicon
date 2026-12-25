import { circle, path, round } from '#draw';
import { draw as drawFlame } from './flame.js';

export const about = {
  name: { en: 'Discount', tr: 'İndirim' },
  label: { en: 'Offers', tr: 'Kampanyalar' },
  hint: { en: 'A coupon or discount.', tr: 'Kupon ya da indirim.' },
  topic: 'Price and offers',
  sectors: ['shopping'],
  words: {
    en: [
      'coupon',
      'sale',
      'promo',
      'offer',
      'percent',
      'deal',
      'voucher',
      'outlet',
      'special offers',
      'offers',
    ],
    tr: [
      'kupon',
      'kampanya',
      'fırsat',
      'yüzde',
      'promosyon',
      'kampanyalar',
      'kuponlarım',
      'indirimli ürünler',
      'özel teklifler',
    ],
  },
};

export function draw(p) {
  const coupon = [
    [2, 4.5],
    [22, 4.5],
    [22, 9.2, 0.3],
    [20, 12, 0.5],
    [22, 14.8, 0.3],
    [22, 19.5],
    [2, 19.5],
    [2, 14.8, 0.3],
    [4, 12, 0.5],
    [2, 9.2, 0.3],
  ];
  return {
    body: [path(coupon, p)],
    details: ['M15 8.4L9 15.6'],
    dots: p.simple
      ? [circle(8.6, 9.2, 1.9), circle(15.4, 14.8, 1.9)]
      : [circle(8.9, 9.4, 1.5), circle(15.1, 14.6, 1.5)],
  };
}

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  coupon: {
    name: { en: 'Discount, coupon', tr: 'İndirim, kupon' },
    words: { en: ['coupon percent'], tr: ['yüzdeli kupon'] },
    draw,
  },
  percent: {
    name: { en: 'Discount, percent', tr: 'İndirim, yüzde' },
    words: { en: ['percent badge'], tr: ['yüzde rozeti'] },
    draw: (p) => ({
      body: [
        path(
          [...Array(20)].map((_, i) => {
            const a = -Math.PI / 2 + (i * Math.PI) / 10;
            const q = i % 2 ? 8.5 : 10.1;
            return [round(12 + q * Math.cos(a)), round(12 + q * Math.sin(a)), 0.5];
          }),
          { ...p, corners: null },
        ),
      ],
      details: ['M15.2 8.8L8.8 15.2'],
      dots: [circle(8.9, 9.3, 1.5), circle(15.1, 14.7, 1.5)],
    }),
  },
  flame: {
    name: { en: 'Discount, flame', tr: 'İndirim, alev' },
    words: { en: ['hot deal'], tr: ['yüzdeli alev', 'sıcak fırsat'] },
    draw: (p) => ({
      body: drawFlame(p).body,
      details: ['M14.4 12.8L9.6 18'],
      dots: [circle(9.4, 13.6, 1.25), circle(14.6, 17.2, 1.25)],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: ['black friday', 'cyber monday', 
    'discount', 'coupon', 'sale', 'percent', 'percentage', 'promo', 'promo code', 'deal', 'offer',
    'voucher', 'money off', 'special offer', 'percent off', 'got a code', 'make it cheaper',
    'bargain', 'markdown', 'half price', 'knock some off', 'enter code', 'save money',
    'end of season', 'student rate', 'rebate', 'cheap deals', 'discount badge', 'sale badge',
    'promo badge', 'deal stamp', 'promotion', 'percentage rosette', 'on sale', 'markdown badge',
  ],
  tr: ['kara cuma', 'efsane cuma', 'büyük indirim günleri', 
    'indirim', 'kupon', 'kampanya', 'fırsat', 'yüzde', 'yüzde işareti', 'promosyon', 'indirim kodu',
    'kupon kodu', 'ucuzluk', 'indirimli ürünler', 'daha ucuza almak istiyorum', 'hediye çeki kodu',
    'kuponlarım', 'özel teklif', 'kodum var nereye yazacağım', 'biraz ucuzlasa', 'pazarlık',
    'tenzilat', 'iskonto', 'yüzde yirmi düştü', 'sezon sonu', 'outlet fiyatı', 'bedavaya yakın',
    'kod gir', 'ikinci ürüne yarı fiyat', 'şansım varken alayım', 'avantajlı fiyat',
    'kesinti yapılmış', 'öğrenciye ucuz', 'çek kodu', 'kaçırılmayacak fiyat', 'indirim rozeti',
    'yüzdeli rozet', 'yüzde işareti damga', 'kampanya rozeti', 'fırsat damgası', 'indirimli ürün',
    'sezon indirimi', 'yüzde indirim', 'tırtıklı yuvarlak yüzde', 'outlet fırsatı',
    'avantajlı fiyat rozeti',
  ],
};
