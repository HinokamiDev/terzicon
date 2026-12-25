import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Cheese', tr: 'Peynir' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['dairy', 'deli', 'cheddar'],
    tr: ['süt ürünü', 'şarküteri', 'kaşar', 'kahvaltılık'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 11.4, 0.4],
          [15, 4, 0.8],
          [22, 11.4, 0.4],
          [22, 20],
          [2, 20],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    details: ['M2 11.4H22'],
    dots: [circle(7.6, 15.7, 1.5), circle(14.6, 16, 1.9)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'made from milk', 'yellow with holes', 'mouse food', 'cheese board', 'lactose free',
    'milk allergy', 'grated cheese', 'mozzarella', 'parmesan', 'dairy products', 'cheesemonger',
    'say cheese', 'cheese', 'cheddar', 'dairy', 'swiss cheese', 'cheese slice', 'emmental',
    'cheese wedge', 'snack', 'contains milk', 'deli', 'lactose', 'cheese block',
  ],
  tr: [
    'sütten yapılan', 'delikli sarı dilim', 'kahvaltıda ne var', 'beyaz peynir', 'tulum peyniri',
    'eski kaşar', 'gravyer', 'laktozsuz var mı', 'peynir tabağı', 'süt alerjisi', 'eritmelik',
    'köy peyniri', 'süt ve kahvaltılık', 'peynir', 'kaşar', 'delikli peynir', 'peynir dilimi',
    'süt ürünü', 'kahvaltılık', 'kaşar peyniri', 'çedar', 'laktoz', 'süt içerir', 'mandıra',
    'şarküteri', 'üçgen peynir', 'sarı peynir', 'fare yemi',
  ],
};
