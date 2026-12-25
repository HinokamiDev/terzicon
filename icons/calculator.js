import { dot, path, rect } from '#draw';

export const about = {
  name: { en: 'Calculator', tr: 'Hesap makinesi' },
  label: { en: 'Calculator', tr: 'Hesaplama aracı' },
  topic: 'Payment',
  sectors: ['core'],
  words: { en: [], tr: ['hesaplama', 'hesaplama aracı', 'kredi hesaplama'] },
  aliases: { sfSymbols: ['plus.forwardslash.minus'] },
};

export function draw(p) {
  return {
    body: [path(rect(4, 2, 16, 20), p)],
    details: ['M8 7H16'],
    dots: (p.simple
      ? [
          [9, 12.4],
          [15, 12.4],
          [9, 17],
          [15, 17],
        ]
      : [
          [8.2, 12.2],
          [12, 12.2],
          [15.8, 12.2],
          [8.2, 17],
          [12, 17],
          [15.8, 17],
        ]
    ).map(([x, y]) => dot(p, x, y)),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'calculator', 'calculate', 'calculation', 'math', 'compute', 'loan calculator', 'accounting',
    'estimate', 'calc', 'how much will it cost', 'number keypad device', 'price calculator',
    'work out the total', 'monthly payment', 'what will i pay', 'can i afford it', 'add up',
    'plus minus times divide', 'percentages', 'tax amount', 'sums', 'work out interest',
    'arithmetic', 'number crunching',
  ],
  tr: [
    'hesap makinesi', 'hesapla', 'hesaplama', 'hesaplama aracı', 'kredi hesaplama',
    'ne kadar tutar', 'matematik', 'toplama çıkarma', 'taksit hesapla', 'muhasebe', 'fiyat hesapla',
    'tuşlu makine', 'ödeme planı hesapla', 'faiz hesapla', 'toplamı bul', 'aylık ne öderim',
    'kaça gelir', 'bütçeme uyar mı', 'artı eksi çarpı bölü', 'bakkalın tuşlu aleti', 'kdv ekle',
    'yüzde kaç eder', 'toplama yap', 'rakam tuşları', 'maliyet çıkar', 'kendi ödeme planını çıkar',
    'vergi hesabı', 'ne kadar kredi çekebilirim', 'kuruşu kuruşuna', 'aritmetik',
  ],
};
