import { rotatePath } from '#draw';

export const about = {
  name: { en: 'Bone', tr: 'Kemik' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['orthopaedics', 'fracture', 'skeleton', 'dog treat'],
    tr: ['ortopedi', 'kırık', 'iskelet', 'mama kemiği'],
  },
};

export function draw() {
  return {
    body: [
      rotatePath(
        'M8 9.4L16 9.4A3 3 0 1 1 20.2 12A3 3 0 1 1 16 14.6L8 14.6A3 3 0 1 1 3.8 12A3 3 0 1 1 8 9.4z',
        -45,
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bone', 'dog bone', 'bones', 'skeleton part', 'dog treat', 'chew toy', 'orthopedics',
    'fracture', 'bone health', 'anatomy', 'x ray', 'joint', 'treat for my dog', 'broke my arm',
    'my knee hurts', 'knobs on both ends', 'what dogs bury', 'marrow', 'rib', 'femur',
    'plaster cast', 'bone broth', 'osteoporosis', 'calcium', 'physical therapy',
  ],
  tr: [
    'kemik', 'köpek kemiği', 'iskelet parçası', 'kemikler', 'köpek maması kemiği', 'ortopedi',
    'kırık kemik', 'kemik sağlığı', 'anatomi', 'kemirme oyuncağı', 'beyaz kemik', 'röntgen',
    'köpeğime ödül', 'eklem', 'kemik erimesi', 'kolum kırıldı', 'dizim ağrıyor', 'belim tutuldu',
    'köpeğin ağzındaki', 'iki ucu yumru', 'içi ilikli', 'ilik', 'kaval kemiği', 'kaburga', 'alçı',
    'alçıya almak', 'kırık çıkıkçı', 'fizik tedavi', 'kalsiyum', 'kemik suyu', 'osteoporoz',
  ],
};
