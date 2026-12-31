import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Butter', tr: 'Tereyağı' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['stick of butter', 'spread', 'margarine'],
    tr: ['tereyağ', 'margarin', 'süt ürünü', 'köy tereyağı'],
  },
};

/** Block with its first slice cut off, over a butter knife. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [7, 8.4, 0.4],
          [11, 2.4, 0.4],
          [22, 2.4, 0.4],
          [22, 9.2, 0.4],
          [17.2, 15.4, 0.4],
          [7, 15.4, 0.4],
        ],
        evenRadius(p, 1),
      ),
    ],
    details: [p.simple ? 'M7.4 8.6H17.2L21.4 3.2' : 'M7.4 8.6H17.2L21.4 3.2M17.2 8.6V15'],
    cutouts: [p.simple ? 'M6 8.6H17.2L23 1.1' : 'M6 8.6H17.2L23 1.1M17.2 8.6V17'],
    solid: [
      path(
        [
          [2, 8.4, 0.4],
          [6, 2.4, 0.4],
          [9.1, 2.4, 0.4],
          [5.3, 8.2, 0],
          [5.3, 15.4, 0.4],
          [2, 15.4, 0.4],
        ],
        evenRadius(p, 1),
      ),
      'M3 18.2H9.6C10.6 18.2 11 17.8 12 17.8H20C21.2 17.8 22 18.4 22 19.4C22 20.8 20.6 21.4 19 21.4H12C11 21.4 10.6 20.2 9.6 20.2H3A1 1 0 0 1 3 18.2z',
    ],
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'salted butter', 'unsalted butter', 'slice of butter', 'pat of butter', 'butter knife',
    'butter dish', 'bread and butter', 'baking ingredient', 'spread on bread', 'dairy product',
    'contains milk', 'melted butter', 'clarified butter', 'cooking fat', 'creamery',
    'breakfast spread', 'block of butter', 'yellow block', 'put on toast', 'melts in the pan',
    'dairy fat', 'sliced yellow brick', 'buttered bread', 'dairy aisle', 'yellow stick on dish',
    'croissant ingredient',
  ],
  tr: [
    'tere yağı', 'trabzon tereyağı', 'yayık tereyağı', 'kahvaltılık', 'ekmeğe sürülen',
    'ekmeğe yağ sürmek', 'yağ kalıbı', 'yağ dilimi', 'tuzsuz tereyağı', 'pastacılık yağı',
    'süt içerir', 'sade yağ', 'eritilmiş tereyağı', 'katı yağ', 'kahvaltı tereyağı', 'şarküteri',
    'tereyağı bıçağı', 'kahvaltıda sürülen sarı', 'sarı kalıp yağ', 'dilimlenmiş yağ kalıbı',
    'tavada eritilen yağ', 'tereyağlı ekmek', 'süt reyonu', 'sütten yapılan yağ', 'trabzon yağı',
    'kahvaltılık yağ', 'pilavın yağı', 'hamur işi malzemesi', 'paket yağ', 'erimiş yağ',
  ],
};
