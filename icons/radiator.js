import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Radiator', tr: 'Radyatör' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['heating', 'heater', 'central heating'],
    tr: ['kalorifer', 'petek', 'ısıtma', 'kombi'],
  },
};

export function draw(p) {
  return {
    body: (p.simple ? [4, 13] : [3.6, 9.3, 15]).map((x) =>
      path(rect(x, 3.6, p.simple ? 7 : 5.4, 14.8), evenRadius(p, 2)),
    ),
    lines: [
      `M${round(2 + capInset(p))} 7.4H4.4M19.8 14.6H${round(22 - capInset(p))}`,
      `M6.3 18.4V${round(21 - capInset(p))}M17.7 18.4V${round(21 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'radiators', 'heating panel', 'i am cold', 'warm the room', 'ribbed wall heater',
    'bleed the radiator', 'panel heater', 'oil filled heater', 'towel warmer', 'heating included',
    'hot water heating', 'heating system', 'heater service', 'turn up the heat', 'winter heating',
    'boiler and radiators', 'radiator fitting', 'columns on the wall', 'thermostat valve',
    'house is freezing',
  ],
  tr: [
    'kalorifer peteği', 'petek temizliği', 'ısınamıyorum', 'ev soğuk', 'peteği aç',
    'duvardaki dilimli ısıtıcı', 'panel radyatör', 'merkezi ısıtma', 'doğalgaz tesisatı',
    'havlupan', 'yerden değil petekten', 'petek havası alma', 'ısı ayarı petek', 'ısınma sistemi',
    'kalorifer yanıyor mu', 'sıcak su borulu ısıtıcı', 'odayı ısıt', 'elektrikli petek',
    'yağlı radyatör', 'kış bakımı ısıtma', 'petek montajı', 'ısınma dahil mi',
    'dikey çubuklu ısıtıcı', 'soğuk duvar ısıtma', 'kombi petek servisi', 'pay ölçer',
  ],
};
