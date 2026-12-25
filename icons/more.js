import { circle } from '#draw';

export const about = {
  name: { en: 'More', tr: 'Daha fazla' },
  hint: { en: 'The remaining options open.', tr: 'Kalan seçenekler açılıyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['ellipsis', 'everything else', 'overflow'], tr: ['üç nokta', 'diğer'] },
};

export function draw() {
  return {
    solid: [circle(12, 4.4, 2.1), circle(12, 12, 2.1), circle(12, 19.6, 2.1)],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  vertical: {
    name: { en: 'More, vertical', tr: 'Daha fazla, dikey' },
    words: { en: ['dots vertical', 'kebab'], tr: ['dikey üç nokta'] },
    draw,
  },
  horizontal: {
    name: { en: 'More, horizontal', tr: 'Daha fazla, yatay' },
    words: { en: ['dots horizontal', 'ellipsis'], tr: ['yatay üç nokta'] },
    draw: () => ({
      solid: [circle(4.4, 12, 2.1), circle(12, 12, 2.1), circle(19.6, 12, 2.1)],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'more', 'ellipsis', 'three dots', 'more options', 'overflow menu', 'kebab menu',
    'meatball menu', 'show more', 'other', 'additional actions', 'etc', 'see more',
    'what else can i do', 'where is delete', 'hidden options', 'the rest', 'dot dot dot',
    'and so on', 'extra options', 'other stuff', 'more settings', 'row of dots', 'see all options',
    'further actions',
  ],
  tr: [
    'daha fazla', 'üç nokta', 'diğer', 'diğer seçenekler', 'fazlası', 'ek seçenekler',
    'yan yana üç nokta', 'devamı', 'başka neler var', 'daha çok işlem', 'seçenek menüsü',
    'noktalı menü', 'ayrıntılı işlemler', 'kalanları göster', 'başka ne yapabilirim',
    'sil düzenle nerede', 'gizli seçenekler', 'diğerleri nerede', 'burada bitmiyor', 'sığmayanlar',
    'vesaire', 'geriye kalan', 'üç küçük benek', 'nokta nokta nokta', 'başka işlem',
    'öteki düğmeler', 'ek işlemler', 'tümünü gör', 'diğer ayarlar', 've saire',
  ],
};
