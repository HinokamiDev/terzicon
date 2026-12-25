import { circle, path } from '#draw';

export const about = {
  name: { en: 'Doctor', tr: 'Doktor' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['physician', 'nurse', 'find a doctor', 'medic'],
    tr: ['hekim', 'sağlık çalışanı', 'hemşire', 'doktor bul', 'uzman hekim'],
  },
};

export function draw(p) {
  return {
    body: [
      circle(12, 6.2, 4.2),
      path(
        [
          [3, 22, 0.5],
          [3, 12, { radius: 4.6 }],
          [21, 12, { radius: 4.6 }],
          [21, 22, 0.5],
        ],
        p,
      ),
    ],
    details: ['M12 14.4V20M9.2 17.2H14.8'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'gp', 'family doctor', 'general practitioner', 'surgeon', 'specialist', 'our doctors',
    'medical team', 'medical staff', 'see a doctor', 'ask a doctor', 'talk to a doctor',
    'i need a check up', 'person in white coat', 'which doctor should i see', 'call the nurse',
    'clinician', 'healthcare worker', 'dentist', 'online consultation', 'doc', 'our specialists',
  ],
  tr: [
    'doktora görünmek istiyorum', 'muayene olacağım', 'hekim seç', 'doktorlarımız', 'hekim kadrosu',
    'uzman kadromuz', 'tıbbi ekip', 'aile hekimi', 'aile doktoru', 'diş hekimi', 'pratisyen',
    'cerrah', 'tabip', 'doktora sor', 'doktora danış', 'hangi doktora gitmeliyim',
    'hastayım biri baksın', 'beyaz önlüklü kişi', 'boynunda dinleme aleti olan', 'işyeri hekimi',
    'online doktor görüşmesi', 'doktor randevusu', 'hekime ulaş', 'sağlık personeli',
    'hemşire çağır', 'ebe', 'klinisyen',
  ],
};
