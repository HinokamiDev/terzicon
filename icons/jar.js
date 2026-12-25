import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Jar', tr: 'Kavanoz' },
  topic: 'Food and drink',
  sectors: ['home', 'food'],
  words: {
    en: ['jam', 'pickle', 'storage jar', 'preserve'],
    tr: ['reçel', 'turşu', 'saklama kabı', 'cam kavanoz'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4, 7, 16, 15), evenRadius(p, 3.4))],
    solid: [path(rect(5.4, 2, 13.2, 3.8), evenRadius(p, 1))],
    details: ['M4 12H20M4 17H20'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'jar', 'glass jar', 'mason jar', 'jam jar', 'container with lid', 'pickle jar', 'honey jar',
    'empty jar', 'pantry', 'preserves', 'tip jar', 'storage jar', 'cant open the lid',
    'grandmas jam', 'cookie jar', 'homemade preserves', 'marmalade', 'peanut butter', 'pickling',
    'spice jar', 'screw top glass', 'sterilised jars', 'overnight oats', 'glass pot',
  ],
  tr: [
    'kavanoz', 'cam kavanoz', 'reçel kavanozu', 'turşu kavanozu', 'kapaklı cam kap', 'bal kavanozu',
    'boş kavanoz', 'saklama kabı', 'erzak', 'konserve', 'bahşiş kavanozu', 'biriktirme kavanozu',
    'sos kavanozu', 'kiler', 'kapağını açamıyorum', 'anneannemin reçeli', 'turşu kurmak',
    'salça kavanozu', 'bakliyat koyulan cam', 'cam kap kapaklı', 'kışlık hazırlık',
    'ev yapımı reçel', 'kavanoz kapağı', 'erişilmez kurabiye kavanozu', 'vakumlu kapak',
    'sterilize kavanoz', 'ev yapımı ürünler', 'marmelat',
  ],
};
