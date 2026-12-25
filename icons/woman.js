import { path } from '#draw';

export const about = {
  name: { en: 'Woman', tr: 'Kadın' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['female', 'lady', 'women', 'woman seller'],
    tr: ['kadın girişimci', 'bayan', 'hanım', 'kadın üye'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [3, 22, 0.5],
          [3, 14.6, { radius: 5.8 }],
          [21, 14.6, { radius: 5.8 }],
          [21, 22, 0.5],
        ],
        p,
      ),
    ],
    solid: [
      'M5.4 12.2V8.2A6.6 6.4 0 0 1 18.6 8.2V12.2A.9 .9 0 0 1 17.7 13.1H6.3A.9 .9 0 0 1 5.4 12.2z' +
        'M8.9 7.6V8.9A3.1 3.1 0 0 0 15.1 8.9V7.9C13.2 7.8 11.9 7 11.1 5.7C10.6 6.7 9.9 7.3 8.9 7.6z',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'womens section', 'womens clothing', 'for women', 'for her', 'gift for her', 'gift for mom',
    'gift for girlfriend', 'girl', 'girls', 'mother', 'wife', 'mrs', 'she', 'person with long hair',
    'gender female', 'ladies section', 'ladies', 'womens health', 'womens toilet', 'female user',
    'businesswoman', 'female founder',
  ],
  tr: [
    'kadın reyonu', 'kadın giyim', 'bayan giyim', 'kadınlar için', 'bayanlar', 'kadınlara özel',
    'hanımlara', 'kız', 'kız arkadaşıma hediye', 'anneme hediye', 'eşime hediye', 'anne', 'teyze',
    'abla', 'genç kız', 'hatun', 'uzun saçlı kişi', 'saçlı kadın yüzü', 'cinsiyet kadın',
    'cinsiyet seçimi kadın', 'dişi', 'kadın sağlığı', 'kadınlar tuvaleti', 'kadın kullanıcı',
    'kadın hastalıkları', 'kadın emeği',
  ],
};
