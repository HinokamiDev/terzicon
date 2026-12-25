import { noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Form', tr: 'Form' },
  hint: { en: 'A document to fill in.', tr: 'Doldurulacak belge.' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['application form', 'apply'],
    tr: [
      'başvuru',
      'başvur',
      'bilgi talebi',
      'teklif formu',
      'bilgi al',
      'iletişim formu',
      'contact form',
    ],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2.8, 2, 15.4, 20), p)],
    details: p.simple ? ['M7.2 8H13.8'] : ['M7 7.2H14M7 11.4H10.8'],
    gap: [
      path(
        [
          [10.4, 25],
          [11.4, 16.6],
          [19.5, 8.5],
          [24.6, 13.6],
          [24.6, 25],
        ],
        noRadius(p),
      ),
    ],
    solid: [
      path(
        [
          [12.6, 20.6, 0.2],
          [13.2, 17.4, 0.2],
          [19.5, 11.1, 0.4],
          [22, 13.6, 0.4],
          [15.7, 19.9, 0.2],
        ],
        p,
      ),
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'application', 'application form', 'apply', 'fill in form', 'request form', 'survey',
    'sign up form', 'questionnaire', 'fill out', 'request a quote', 'enquiry form',
    'fill in the blanks', 'job application', 'submit a request', 'leave your details',
    'paper with fields', 'answer these questions', 'registration form', 'get a quote',
    'start application', 'intake sheet', 'apply now', 'petition',
  ],
  tr: [
    'form', 'başvuru formu', 'başvuru', 'başvur', 'formu doldur', 'teklif formu', 'bilgi talebi',
    'anket', 'talep formu', 'kayıt formu', 'doldurulacak belge', 'dilekçe',
    'başvuru yapmak istiyorum', 'kutucuklu kağıt', 'teklif al', 'bilgilerimi nereye yazacağım',
    'boşlukları doldur', 'matbu form', 'müracaat', 'müracaat et', 'talebimi yazayım',
    'iş başvurusu', 'hemen başvurun', 'soruları cevapla', 'bilgi bırak', 'size dönelim formu',
    'satırları olan kağıt', 'kaydımı yaptırmak istiyorum', 'test sürüşü başvurusu',
    'kredi başvurusu yap', 'talep oluştur',
  ],
};
