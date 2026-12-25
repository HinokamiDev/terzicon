import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Fax', tr: 'Faks' },
  topic: 'Contact',
  sectors: ['logistics', 'finance', 'software', 'health', 'education'],
  words: {
    en: ['fax number', 'fax machine', 'office phone'],
    tr: ['faks numarası', 'faks makinesi', 'belgegeçer', 'sabit telefon'],
  },
  aliases: { sfSymbols: ['faxmachine'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [10.6, 10, 0],
          [10.6, 2, 0.8],
          [19.4, 2, 0.8],
          [19.4, 10, 0],
        ],
        evenRadius(p, 1.6),
      ),
      path(rect(8, 9, 14, 13), evenRadius(p, 2)),
    ],
    solid: [
      path(
        [
          [2, 7],
          [6.4, 7],
          [6.4, 11.6],
          [5, 12.6, 0],
          [5, 16.4, 0],
          [6.4, 17.4],
          [6.4, 22],
          [2, 22],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    dots: [
      [12.7, 13.4],
      [17.3, 13.4],
      [12.7, 17.6],
      [17.3, 17.6],
    ].map(([x, y]) => circle(x, y, 1.35)),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fax machine', 'send fax', 'fax number', 'facsimile', 'office equipment', 'office machine',
    'fax line', 'document transmission', 'receive fax', 'old office', 'telefax', 'paper phone',
    'fax us the form', 'fax did not go through', 'paper through the phone line',
    'phone that prints', 'send signed papers', 'faxing', 'machine with handset and paper',
    'nineties office gadget', 'old school document sending', 'fax cover sheet', 'tel and fax',
    'dial tone and paper',
  ],
  tr: [
    'faks', 'faks makinesi', 'faks gönder', 'faks numarası', 'belgegeçer', 'faks çek',
    'ofis cihazı', 'iletişim bilgileri faks', 'kağıtlı telefon', 'evrak göndermek', 'faks al',
    'eski ofis cihazı', 'faks hattı', 'telefonla belge', 'fax', 'belgeyi fakslamam lazım',
    'faks gelmedi', 'fakslamak', 'telefon hattından kağıt yollama', 'imzalı evrakı faksla',
    'resmi yazı gönderimi', 'kağıt çıkaran telefon', 'telefaks', 'faks tonu geliyor',
    'doksanlardan kalma ofis aleti', 'ahizeli yazıcı', 'noter evrakı gönderme',
    'faks ve telefon numaramız', 'çevirmeli belge', 'belge geçer', 'künyede faks',
  ],
};
