import { evenRadius, noRadius, path } from '#draw';

export const about = {
  name: { en: 'Hospital', tr: 'Hastane' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['clinic', 'emergency room', 'medical centre'],
    tr: ['sağlık kuruluşu', 'klinik', 'acil servis', 'sağlık ocağı'],
  },
  aliases: { sfSymbols: ['cross.case'] },
};

/** A middle block with two low wings; without the wings it reads as a tombstone. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 11],
          [6.2, 11, 0],
          [6.2, 2],
          [17.8, 2],
          [17.8, 11, 0],
          [22, 11],
          [22, 22],
          [2, 22],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: p.roundCaps ? ['M12 6.6V11.6M9.5 9.1H14.5'] : ['M12 5.8V12.4M8.7 9.1H15.3'],
    dots: [
      path(
        [
          [10, 22],
          [10, 16.4],
          [14, 16.4],
          [14, 22],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'im sick', 'where can i get treated', 'surgery', 'having a baby', 'visit a patient',
    'building with a cross', 'private hospital', 'our hospitals', 'departments', 'er visit',
    'covered hospitals', 'medical care', 'hospital', 'clinic', 'medical center', 'healthcare',
    'health facility', 'emergency room', 'doctor', 'infirmary', 'medical building', 'er',
    'nearest hospital', 'treatment', 'health care',
  ],
  tr: [
    'çok hastayım', 'nereye tedaviye gideyim', 'ameliyat olacağım', 'hasta ziyareti',
    'yatış işlemleri', 'doğum yapacağım', 'şifahane', 'dispanser', 'özel hastane',
    'devlet hastanesi', 'haçlı bina', 'tıbbi birimler', 'bölümlerimiz',
    'sigortam hangi hastanede geçer', 'hastanelerimiz', 'hastane', 'klinik', 'sağlık merkezi',
    'tıp merkezi', 'acil servis', 'sağlık kuruluşu', 'hastaneye gitmek istiyorum', 'doktor',
    'muayene', 'en yakın hastane', 'artı işaretli bina', 'sağlık ocağı', 'poliklinik', 'tedavi',
    'anlaşmalı hastaneler',
  ],
};
