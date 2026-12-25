import { circle, path } from '#draw';

export const about = {
  name: { en: 'Tax', tr: 'Vergi' },
  topic: 'Payment',
  sectors: ['finance', 'automotive'],
  words: {
    en: ['vat', 'tax return', 'tax form', 'tax rate'],
    tr: ['kdv', 'ötv', 'vergi beyannamesi', 'vergi oranı', 'stopaj'],
  },
};

/** The document icon with a percent sign. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2],
          [14.6, 2, 0.3],
          [20, 7.4, 0.3],
          [20, 22],
          [4, 22],
        ],
        p,
      ),
    ],
    details: ['M15 9.4L9 17.4'],
    dots: [circle(9, 10.4, 1.6), circle(15, 16.4, 1.6)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tax', 'vat', 'tax return', 'pay my taxes', 'tax form', 'tax rate', 'including tax',
    'excluding tax', 'income tax', 'tax declaration', 'tax office letter', 'how much tax',
    'sales tax', 'tax deduction', 'tax certificate', 'percent on a document', 'property tax',
    'file my taxes', 'irs', 'money owed to the government', 'accountant', 'tax refund',
    'tax season', 'tax bracket', 'taxpayer', 'hmrc', 'withholding', 'tax advisor',
    'audited by the government', 'gst',
  ],
  tr: [
    'vergi', 'kdv', 'ötv', 'vergi beyannamesi', 'vergi öde', 'vergi borcu', 'kdv dahil',
    'kdv hariç', 'vergi levhası', 'gelir vergisi', 'vergi dairesi', 'vergi oranı', 'stopaj',
    'ne kadar vergi', 'motorlu taşıtlar vergisi', 'emlak vergisi', 'beyanname ver', 'yüzdeli belge',
    'devlete ödenen para', 'maliye', 'mükellef', 'muhasebeci', 'mali müşavir', 'vergi iadesi',
    'vergi numarası', 'vergi kaçırmak', 'maliyeden yazı geldi', 'vergi cezası', 'muhtasar',
    'matrah', 'kurumlar vergisi', 'vergi dilimi', 'vergi danışmanlığı', 'serbest meslek makbuzu',
  ],
};
