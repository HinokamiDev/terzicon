import { evenRadius, ground, path, rect } from '#draw';

export const about = {
  name: { en: 'Rubber stamp', tr: 'Damga' },
  topic: 'Time and documents',
  sectors: ['logistics', 'finance', 'software'],
  words: {
    en: ['stamp', 'seal', 'notary', 'customs stamp'],
    tr: ['kaşe', 'mühür', 'onaylı belge', 'gümrük damgası', 'noter'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8, 5.6, { radius: 3.6 }],
          [8, 2, { radius: 3.6 }],
          [16, 2, { radius: 3.6 }],
          [16, 5.6, { radius: 3.6 }],
        ],
        p,
      ),
      path(rect(2.6, 13, 18.8, 5.4), evenRadius(p, 1.7)),
    ]
      .slice(1)
      .concat(
        'M12 2A4.2 4.2 0 0 1 15.6 8.4C14.8 9.8 14.8 11 15.4 13H8.6C9.2 11 9.2 9.8 8.4 8.4A4.2 4.2 0 0 1 12 2z',
      ),
    lines: [ground(p, 3.6, 20.4)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'stamp', 'ink stamp', 'stamp a document', 'official seal', 'certify', 'certified',
    'attestation', 'notarize', 'company stamp', 'passport stamp', 'approved document',
    'officially approved', 'authenticated', 'seal of authenticity', 'wooden handle stamper',
    'stamper', 'paperwork', 'apostille', 'endorse', 'official record', 'thing you press on paper',
  ],
  tr: [
    'damga vur', 'kaşe bas', 'mühür bas', 'ıstampa', 'ıstampalı kaşe', 'tahta saplı mühür',
    'basılan şey', 'evraka bas', 'resmi onay', 'tasdik', 'tasdikli', 'noter onayı',
    'belgeyi onaylat', 'imza kaşe', 'şirket kaşesi', 'gümrükten geçti', 'pasaport damgası',
    'orijinallik mührü', 'resmiyet', 'yetkili onayı', 'apostil', 'ruhsat onayı', 'sertifika mührü',
    'onay damgası', 'kayda geçirildi', 'evrak işleri', 'resmi belge',
  ],
};
