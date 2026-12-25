import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Loan', tr: 'Kredi' },
  topic: 'Payment',
  sectors: ['finance', 'automotive'],
  words: {
    en: ['credit', 'personal loan', 'borrow money', 'lending'],
    tr: ['ihtiyaç kredisi', 'banka kredisi', 'borç para', 'finansman'],
  },
};

/** Money in an open hand; the donation has a heart there. */
export function draw(p) {
  return {
    body: [path(rect(6.8, 2, 14.4, 8.6), evenRadius(p, 1.8))],
    dots: [circle(14, 6.3, 1.4)],
    solid: [path(rect(1.8, 13, 3.4, 8.6), evenRadius(p, 0.9))],
    lines: [
      'M5.2 14.6H9C11 14.6 11.4 16.6 13.4 16.6H15.6',
      `M5.2 20.4H13.6C16 20.4 19.4 17.6 ${round(22 - capInset(p))} ${round(14.4 + capInset(p) * 0.6)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'loan', 'personal loan', 'apply for a loan', 'borrow money', 'i need cash', 'car loan',
    'bank loan', 'student loan', 'loan calculator', 'pay back in installments', 'lend money',
    'credit application', 'consumer credit', 'low interest loan', 'hand with money', 'financing',
    'how much can i borrow', 'need money fast', 'loan rejected', 'short of cash', 'repayment plan',
    'interest rates', 'get funded', 'business loan', 'cash advance', 'hand holding a coin',
    'credit score check', 'microloan', 'owe money',
  ],
  tr: [
    'kredi', 'kredi çek', 'kredi başvurusu', 'ihtiyaç kredisi', 'borç para', 'paraya ihtiyacım var',
    'taşıt kredisi', 'banka kredisi', 'kredi hesapla', 'düşük faizli kredi',
    'ne kadar kredi alabilirim', 'borç ver', 'finansman', 'öğrenci kredisi', 'elde para',
    'nakit ihtiyacı', 'kredi taksiti', 'kredim onaylandı mı', 'borca girdim',
    'bankadan para çekmek istiyorum', 'kefil lazım', 'borç harç', 'avans hesap', 'tüketici kredisi',
    'kredim çıkmadı', 'kredi notum düşük', 'borçlanma', 'geri ödeme planı', 'faiz oranları',
    'elden borç alma', 'avucuna para konan el', 'esnaf kredisi', 'hemen kredi başvurusu', 'ikraz',
  ],
};
