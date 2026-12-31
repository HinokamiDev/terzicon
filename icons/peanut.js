import { rotatePath } from '#draw';

export const about = {
  name: { en: 'Peanut', tr: 'Yer fıstığı' },
  topic: 'Food and drink',
  sectors: ['food', 'health'],
  words: {
    en: ['peanuts', 'groundnut', 'nut', 'peanut butter', 'monkey nut'],
    tr: ['fıstık', 'fıstık ezmesi', 'kuruyemiş', 'osmaniye fıstığı'],
  },
};

export function draw(p) {
  const tilt = (d) => rotatePath(d, 42);
  return {
    body: [
      tilt(
        'M12 0.4C15.8 0.4 17.8 3 17.6 6.2C17.4 8.8 16.4 9.8 16.4 11.6C16.4 13.4 18.2 14.6 18.2 17.8C18.2 21.2 15.6 23.6 12 23.6C8.4 23.6 5.8 21.2 5.8 17.8C5.8 14.6 7.6 13.4 7.6 11.6C7.6 9.8 6.6 8.8 6.4 6.2C6.2 3 8.2 0.4 12 0.4z',
      ),
    ],
    details: [
      tilt(
        p.simple
          ? 'M12 4.8L12 7.6M12 15.4L12 18.8'
          : 'M10.3 4.4L10.3 6.4M13.7 6L13.7 8M12 10.6L12 12.8M9.7 15.8L9.7 18M14.3 16.6L14.3 18.8',
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'nuts', 'contains peanuts', 'contains nuts', 'nut allergy', 'peanut allergy', 'allergen',
    'peanut shell', 'roasted peanuts', 'salted nuts', 'bar snack', 'nut free', 'may contain nuts',
    'elephant snack', 'trail mix', 'legume', 'satay', 'protein snack', 'shell with two bumps',
    'roasted snack', 'allergen warning', 'crack the shell', 'salted snack', 'elephant food',
    'figure eight shell', 'baseball game snack',
  ],
  tr: [
    'yerfıstığı', 'kabuklu fıstık', 'tuzlu fıstık', 'kavrulmuş fıstık', 'soyulmuş fıstık',
    'fıstık alerjisi', 'yer fıstığı içerir', 'alerjen', 'fıstık içerir', 'kuruyemiş alerjisi',
    'çerez', 'kuruyemişçi', 'bira yanı fıstık', 'fıstıklı', 'eser miktarda fıstık',
    'protein kaynağı', 'maç çerezi', 'kabuklu kuruyemiş', 'ortası boğumlu kabuk',
    'iki göbekli kabuk', 'çerezci', 'bira yanında yenen', 'adana fıstığı', 'kabuğunu kırıp yenen',
    'alerjisi olan', 'alerjen uyarısı', 'sekiz şeklinde kabuk', 'maç izlerken yenen', 'kavrulmuş',
    'tuzlu çerez', 'snickers içindeki',
  ],
};
