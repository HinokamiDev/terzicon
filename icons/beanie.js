import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Beanie', tr: 'Bere' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'baby'],
  words: { en: ['hat', 'winter hat'], tr: ['şapka', 'atkı bere', 'kış şapkası'] },
};

export function draw(p) {
  return {
    body: ['M5 14.6V13C5 8.7 8 6 12 6S19 8.7 19 13V14.6z', path(rect(3.4, 14.6, 17.2, 7, 0.5), p)],
    details: p.simple ? [] : ['M9.2 14.6V21.6', 'M14.8 14.6V21.6'],
    solid: [circle(12, 4.3, 2.3)],
    selected: {
      body: [
        'M5 13.1V13C5 8.7 8 6 12 6S19 8.7 19 13V13.1z',
        path(rect(2.6, 15.2, 18.8, 6.4, 0.5), p),
      ],
      details: [],
      cutouts: [],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'beanie', 'winter hat', 'knit hat', 'bobble hat', 'woolly hat', 'pom pom hat', 'hat', 'cap',
    'headwear', 'toque', 'ski hat', 'knitted cap', 'my ears are cold', 'keep my head warm',
    'winter thing for head', 'wool cap', 'hat with fluffy ball', 'tuque', 'watch cap',
    'hand knitted hat', 'snowboard hat', 'cover my ears', 'cosy hat', 'skullcap',
  ],
  tr: [
    'bere', 'kış şapkası', 'yün bere', 'ponponlu bere', 'örgü şapka', 'şapka', 'başlık',
    'kafam üşüyor', 'atkı bere takımı', 'kışlık bere', 'ponponlu şapka', 'örgü bere', 'baş giyimi',
    'kayak beresi', 'kulaklarım donuyor', 'kışın giyilen kafa şeyi', 'kulağımı kapatan şapka',
    'başım üşümesin', 'takke', 'külah', 'tepesinde püskül olan', 'yünden örülmüş başlık',
    'çocuğa kış şapkası', 'kafaya geçirilen örgü', 'kulaklı başlık', 'kar maskesi',
    'babaannemin ördüğü', 'soğukta kafaya', 'snowboard şapkası', 'ponpon',
  ],
};
