import { capInset, path } from '#draw';

export const about = {
  name: { en: 'Firefighter', tr: 'İtfaiyeci' },
  topic: 'Account and security',
  sectors: ['health', 'education'],
  words: {
    en: ['fireman', 'fire service', 'first responder'],
    tr: ['itfaiye eri', 'itfaiye', 'yangın ekibi'],
  },
};

/** Helmet with a comb, a front shield and a wide brim, and the axe that no miner or cowboy carries. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 22, 0.5],
          [2, 15.4, { radius: 4.4 }],
          [14.6, 15.4, { radius: 4.4 }],
          [14.6, 22, 0.5],
        ],
        p,
      ),
    ],
    lines: ['M5 9.4A3.3 3.3 0 0 0 11.6 9.4', `M18.4 6V${22 - capInset(p)}`],
    solid: [
      'M3.2 7.4C3.2 4.6 5.2 2.9 7 2.7V1.6H9.6V2.7C11.4 2.9 13.4 4.6 13.4 7.4C14.4 7.6 15 8.2 15.2 9C15.4 9.8 14.8 10.4 14 10.2C12.2 9.6 10.4 9.4 8.3 9.4S4.4 9.6 2.6 10.2C1.8 10.4 1.2 9.8 1.4 9C1.6 8.2 2.2 7.6 3.2 7.4z' +
        'M6.4 4.2V6.2C6.4 7.3 7.2 7.8 8.3 8.2C9.4 7.8 10.2 7.3 10.2 6.2V4.2z',
      'M16.4 3.4L19 3.8C20.4 3.6 21.4 2.8 22 1.8C22.7 4.6 22.7 7.4 22 10.2C21.4 9.2 20.4 8.4 19 8.2H17.6V6z',
    ],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'firefighter', 'fireman', 'fire department', 'fire brigade', 'fire crew', 'fire service',
    'firefighter helmet', 'rescue worker', 'first responder', 'emergency services',
    'call the fire department', 'fire rescue', 'fire officer', 'volunteer firefighter',
    'puts out fires', 'person with red helmet', 'saves people from flames', 'hose and ladder',
    'call 911 fire', 'rescues cats', 'fire station', 'emergency responder',
  ],
  tr: [
    'itfaiyeci', 'itfaiye', 'itfaiye eri', 'yangın ekibi', 'itfaiyeyi ara', 'itfaiye kaskı',
    'itfaiye teşkilatı', 'itfaiye numarası', 'kasklı kurtarıcı', 'yangın var', 'yangını söndüren',
    'söndürme görevlisi', 'kurtarma ekibi', 'gönüllü itfaiyeci', 'yangın söndüren',
    'yangını söndürmek', 'kırmızı kasklı görevli', '110 yangın ihbar', 'alevlere giren kahraman',
    'hortum tutan adam', 'kediyi ağaçtan indiren', 'yangın eğitimi', 'ateş söndürücü kişi',
    'acil müdahale ekibi', 'merdivenle kurtaran',
  ],
};
