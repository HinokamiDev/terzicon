import { circle, path } from '#draw';

export const about = {
  name: { en: 'Price', tr: 'Fiyat' },
  hint: { en: 'The price or price tag.', tr: 'Ürünün fiyatı ya da etiketi.' },
  topic: 'Price and offers',
  sectors: ['shopping', 'automotive', 'logistics', 'finance'],
  words: {
    en: ['tag', 'label', 'quote', 'pricing'],
    tr: ['etiket', 'teklif', 'fiyat listesi', 'teklif al'],
  },
  aliases: { sfSymbols: ['tag'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [12.6, 2, 0.6],
          [22, 2],
          [22, 11.4, 0.6],
          [11.4, 22],
          [2, 12.6],
        ],
        p,
      ),
    ],
    dots: [circle(16.6, 7.4, 1.7)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'price', 'price tag', 'tag', 'label', 'cost', 'how much', 'price list', 'get a quote',
    'pricing', 'amount', 'selling price', 'swing tag', 'price info', 'whats it cost',
    'can i afford it', 'is it expensive', 'ask for price', 'how much for this',
    'hanging tag on clothes', 'rate card', 'price on request', 'starting from', 'worth',
    'see pricing', 'tariff', 'tags',
  ],
  tr: [
    'fiyat', 'fiyat etiketi', 'etiket', 'ücret', 'kaç para', 'ne kadar', 'fiyat listesi',
    'teklif al', 'fiyat teklifi', 'bedeli', 'satış fiyatı', 'ipli etiket', 'ürün fiyatı',
    'fiyatını öğrenmek istiyorum', 'tutar', 'kaça bu', 'ne kadara verirsiniz', 'pahalı mı',
    'bütçeme uyar mı', 'paha', 'kaçtan satılıyor', 'ücreti nedir', 'değeri ne',
    'üstündeki kağıt parçası', 'ürüne asılı kart', 'fiyat sor', 'tarife', 'kdv dahil',
    'başlangıç fiyatı', 'parasını öğrenmek istiyorum', 'kuruş kuruş', 'fiyatı göster', 'etiketler',
    'bahsetmeler', 'mentions',
  ],
};
