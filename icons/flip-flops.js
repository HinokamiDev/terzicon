import { path, rect } from '#draw';

export const about = {
  name: { en: 'Flip-flops', tr: 'Terlik' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['slippers', 'sandals', 'beach shoes'],
    tr: ['parmak arası terlik', 'sandalet', 'plaj terliği', 'ev terliği'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(2, 2, 8.8, 20, { radius: 4.2 }), p),
      path(rect(13.2, 2, 8.8, 20, { radius: 4.2 }), p),
    ],
    details: ['M2.6 12.6L6.4 7.4L10.2 12.6', 'M13.8 12.6L17.6 7.4L21.4 12.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'flip flop', 'thongs', 'slides', 'slipper', 'pool shoes', 'shower shoes', 'house slippers',
    'toe post sandals', 'summer footwear', 'open shoes', 'hotel slippers', 'guest slippers',
    'beach sandals', 'something for bare feet', 'slip ons for home', 'holiday footwear',
    'bath slippers', 'jandals', 'comfy indoor footwear',
  ],
  tr: [
    'terlikler', 'banyo terliği', 'havuz terliği', 'deniz terliği', 'tokyo terlik', 'şıpıdık',
    'parmak arası', 'sandalet modelleri', 'yazlık terlik', 'misafir terliği', 'otel terliği',
    'duş terliği', 'açık ayakkabı', 'ayağa rahat şey', 'evde giyilen', 'plajda giyilen ayakkabı',
    'yazın ayağa geçirilen', 'arkası açık', 'takunya', 'bahçe terliği', 'rahat yaz ayakkabısı',
    'iki şeritli tabanlı terlik', 'tatil ayakkabısı', 'ayaklarım terlemesin', 'terlik giyin',
  ],
};
