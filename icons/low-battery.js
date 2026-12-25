import { maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Low battery', tr: 'Düşük pil' },
  topic: 'Fuel and energy',
  sectors: ['electronics', 'automotive'],
  words: {
    en: ['battery low', 'almost empty battery', 'one bar left'],
    tr: ['pil zayıf', 'şarj az', 'pil bitiyor', 'tek çubuk pil'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 6, 17.4, 12), p)],
    solid: [
      path(
        [
          [20.6, 9.6, 0],
          [22, 9.6],
          [22, 14.4],
          [20.6, 14.4, 0],
        ],
        maxRadius(p, 0.9),
      ),
    ],
    details: ['M6.7 10.2V13.8'],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'battery is dying', 'running out of battery', 'phone about to die', 'charge soon',
    'ten percent left', 'battery almost dead', 'plug me in', 'need a charger', 'low power',
    'power saving mode', 'low charge', 'battery warning', 'nearly out of charge',
    'battery drains fast', 'replace the battery', 'phone wont last the day', 'forgot my charger',
    'battery in the red', 'nearly empty cell', 'i am exhausted', 'running on empty',
    'no juice left', 'under twenty percent', 'battery wont hold charge', 'battery replacement',
    'find an outlet', 'flat battery soon',
  ],
  tr: [
    'şarjım bitiyor', 'şarjım az kaldı', 'telefon kapanacak', 'pil bitmek üzere', 'yüzde on kaldı',
    'son çubuk', 'şarj aleti lazım', 'zayıf batarya', 'batarya bitiyor', 'güç tasarrufu',
    'pil uyarısı', 'pili değiştirin', 'şarjı çabuk bitiyor', 'az şarj', 'piller bitmiş',
    'şarjsız kaldım', 'kumandanın pili zayıf', 'telefonum kapanmak üzere',
    'şarj aletim yanımda değil', 'gün ortasında şarj bitti', 'kırmızı yanan pil',
    'içi boşalmış pil', 'neredeyse boş pil', 'pilim bitti', 'yorgunum enerjim yok', 'bitkin',
    'lov batari', 'yirminin altına düştü', 'saatin pili bitmiş', 'powerbank lazım', 'pil değişimi',
    'telefon şarj tutmuyor',
  ],
};
