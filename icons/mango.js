export const about = {
  name: { en: 'Mango', tr: 'Mango' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['tropical fruit', 'stone fruit', 'exotic fruit'],
    tr: ['tropik meyve', 'egzotik meyve', 'hint meyvesi'],
  },
};

export function draw(p) {
  return {
    body: [
      'M13.4 5.2C18.4 5.4 22 9.2 21.8 13.8C21.6 18.6 17 22 11.4 22C6.4 22 2.4 19.8 2 16.8C1.8 14.8 3.6 14 5 12.4C7.4 9.8 8.6 5 13.4 5.2z',
    ],
    details: p.simple ? null : ['M17.8 13C17.8 15.6 16 17.6 13.4 18'],
    lines: ['M14 5.8L14.6 3'],
    solid: ['M13.6 4.4C11.4 5.4 8.4 4.8 6.4 2.2C9.4 1 12.4 1.6 13.6 4.4z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mangoes', 'tropical fruit', 'exotic fruit', 'mango flavour', 'ripe mango', 'mango juice',
    'juicy fruit', 'smoothie fruit', 'summer fruit', 'mango fruit', 'tropical flavor',
    'mango lassi', 'sweet and juicy', 'dried mango', 'mango sorbet', 'alphonso', 'sliced mango',
    'fruit from india', 'orange flesh flat stone', 'sticky hands fruit', 'messy to eat', 'chutney',
    'sticky rice dessert', 'bubble tea flavor', 'hedgehog cut', 'tropical smoothie',
    'salsa with fruit', 'caribbean fruit', 'exotic fruit basket',
  ],
  tr: [
    'mango', 'tropik meyve', 'mango meyvesi', 'egzotik meyve', 'sarı kırmızı meyve', 'tropikal',
    'mango aromalı', 'mango suyu', 'olgun mango', 'çekirdekli sulu meyve', 'yaz meyvesi tropik',
    'smoothie meyvesi', 'manav mango', 'tropikal tat', 'mango dilimi', 'mango kurusu',
    'mangolu dondurma', 'ithal meyve', 'sarı etli meyve', 'meyve reyonu', 'sıcak memleket meyvesi',
    'portakal renkli içi kaygan', 'ortasında yassı çekirdek', 'eline yüzüne bulaşan meyve',
    'hintlilerin meyvesi', 'mengo', 'mangolu çay', 'turşusu da yapılan', 'egzotik meyve sepeti',
    'tayland tatlısı', 'yapışkan pirinçli', 'meyve barı',
  ],
};
