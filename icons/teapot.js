import { capInset, circle, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Teapot', tr: 'Çaydanlık' },
  topic: 'Furniture and tableware',
  sectors: ['electronics', 'home', 'food'],
  words: {
    en: ['double teapot', 'kettle', 'brew tea', 'turkish teapot'],
    tr: ['demlik', 'çay demle', 'semaver', 'su ısıtıcı'],
  },
};

export function draw(p) {
  return {
    body: [
      'M9.4 7H14.2C16.8 8.4 18 10.8 18 13.8C18 17 17 19.8 14.8 22H8.8C6.6 19.8 5.6 17 5.6 13.8C5.6 10.8 6.8 8.4 9.4 7z',
    ],
    solid: [circle(11.8, 4, 2)],
    details: ['M6.4 11.2H17.2'],
    lines: [
      line(
        [
          [17.2, 10.6],
          [22 - p.weight / 2, 10.6],
          [22 - p.weight / 2, 17],
          [17.4, 17],
        ],
        evenRadius(p, 2.6),
      ),
      `M6.6 17.6C3.6 16.6 5 11.6 ${round(2 + capInset(p))} 10.6`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'teapot', 'kettle', 'tea', 'brew tea', 'tea time', 'tea pot', 'herbal tea', 'tea service',
    'steeping', 'hot drink', 'kitchenware', 'infuser', 'put the kettle on',
    'guests are coming for tea', 'pot with spout and handle', 'short and stout', 'fancy a cuppa',
    'brewing pot', 'tea room', 'tea house', 'loose leaf', 'porcelain pot', 'samovar', 'tea set',
  ],
  tr: [
    'demlik', 'çaydanlık', 'çay demlemek', 'çay saati', 'sıcak çay', 'çay ocağı', 'porselen demlik',
    'çay servisi', 'bitki çayı', 'demleme', 'çay molası', 'mutfak gereci', 'ibrik', 'çay koy',
    'kahvaltı çayı', 'misafire çay ikram', 'canım çay çekti', 'altında su üstünde dem',
    'ince uzun ağızlı kap', 'kulplu kapaklı kap', 'ocakta fokurdayan', 'çaydan', 'demlikli takım',
    'tavşan kanı', 'çay evi', 'çay bahçesi', 'rize çayı demle', 'çayı tazele',
  ],
};
