import { circle, evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Doorstep delivery', tr: 'Kapıda teslim' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['leave at door', 'home delivery', 'delivered to door'],
    tr: ['kapıya teslim', 'kapıya bırak', 'evde teslim', 'adrese teslim'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(2, 2, 12.4, 20), evenRadius(p, 2)),
      path(rect(12.4, 12.4, 9.6, 9.6), evenRadius(p, 1.4)),
    ].slice(0, 1),
    gap: [path(rect(10.6, 10.8, 16, 16), noRadius(p))],
    dots: [circle(10.6, 8.6, 1.2)],
    solid: [
      path(rect(12, 12.2, 4.1, 9.8), evenRadius(p, 1)),
      path(rect(17.9, 12.2, 4.1, 9.8), evenRadius(p, 1)),
      path(rect(15.6, 16, 2.8, 6), noRadius(p)),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'doorstep', 'at your door', 'leave parcel by door', 'package on porch', 'porch delivery',
    'contactless delivery', 'bring it to my house', 'delivery to my address', 'door to door',
    'leave it outside', 'do not ring just leave', 'delivery instructions',
    'where should we leave it', 'to your doorstep', 'package at door', 'front door drop off',
    'safe place delivery', 'delivered to apartment', 'i am not home', 'drop at entrance',
    'delivery preference',
  ],
  tr: [
    'kapımın önüne bırakın', 'kapıya asın', 'zile basmayın bırakın', 'evde yokum kapıya koyun',
    'paket kapıda bekliyor', 'kapıdaki koli', 'eşikteki paket', 'kapı önü teslimat', 'evime gelsin',
    'eve kadar getirin', 'ayağıma gelsin', 'adresime gönderin', 'temassız teslimat',
    'komşuya bırakmayın kapıya', 'daire kapısına kadar', 'kata kadar çıkarılsın', 'kapı ve kutu',
    'kapının yanında paket', 'teslimat talimatı', 'nereye bırakalım', 'teslim tercihi',
    'evlere servis', 'adrese servis', 'kuryeyi kapıda karşıla', 'kapınıza kadar',
    'teslimat kapınızda',
  ],
};
