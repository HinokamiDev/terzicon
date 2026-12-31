import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Doner kebab', tr: 'Döner' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['doner', 'kebab', 'shawarma', 'gyros'],
    tr: ['döner kebap', 'iskender', 'şavurma', 'kebap'],
  },
};

/** Meat on its upright spit, wide on top, and the long knife that shaves it. */
export function draw(p) {
  const y = round(22 - p.weight / 2);
  return {
    body: [
      'M4 4.2H14.4C16.4 4.2 16.4 7.2 15 7.8C16 8.6 15.4 10.8 14.1 11.2C15 12.2 14.2 14 13 14.4C13.2 16.4 12.4 17.8 10.6 17.8H7.8C6 17.8 5.2 16.4 5.4 14.4C4.2 14 3.4 12.2 4.3 11.2C3 10.8 2.4 8.6 3.4 7.8C2 7.2 2 4.2 4 4.2z',
    ],
    details: p.simple ? null : ['M8.4 9.4H11.4M7.6 13H10'],
    lines: [
      `M9.2 ${round(1.6 + capInset(p))}V4.6M9.2 17.6V${y}`,
      `M${round(3 + capInset(p))} ${y}H${round(14.4 - capInset(p))}`,
    ],
    solid: [
      'M21.6 2.6C22.6 7 21.4 11.6 19.4 15.4L17 14.6C18.4 10.4 19.4 6.4 19.6 2.6C19.8 1.6 21.4 1.6 21.6 2.6z',
      'M16.7 15.8L19 16.6L17.4 21.2C17.1 22.1 16.2 22.4 15.6 22.1C14.9 21.8 14.7 21.2 15 20.5z',
    ],
  };
}
export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'kebap', 'turkish kebab', 'turkish food', 'kebab shop', 'meat on a spit', 'rotating meat',
    'vertical grill', 'sliced meat', 'carved meat', 'chicken doner', 'lamb kebab',
    'late night food', 'al pastor', 'turkish restaurant', 'doner knife', 'spit roast', 'halal food',
    'gyro', 'meat on vertical spit', 'shaved meat', 'turkish fast food', 'meat in pita',
    'late night takeaway', 'berlin street food', 'spinning meat cone', 'meat sliced with knife',
    'stacked meat on stick',
  ],
  tr: [
    'dönerci', 'et döner', 'tavuk döner', 'yaprak döner', 'bursa iskender', 'dürüm döner',
    'pilav üstü döner', 'ekmek arası döner', 'döner bıçağı', 'döner tezgâhı', 'şişte dönen et',
    'dikey şiş', 'kebapçı', 'türk mutfağı', 'kesilen et', 'odun ateşinde döner', 'porsiyon döner',
    'döner ocağı', 'gyros', 'dönen et', 'şişte dönen büyük et', 'ince ince kesilen et',
    'döner kesen usta', 'yarım ekmek döner', 'lavaşa sarılan et', 'dikey ızgara',
    'bıçakla kesilen et', 'pilav üstü', 'bursa yemeği', 'paket servis dönerci',
  ],
};
