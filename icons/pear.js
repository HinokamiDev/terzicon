export const about = {
  name: { en: 'Pear', tr: 'Armut' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['fruit', 'pear juice'], tr: ['meyve suyu', 'ankara armudu'] },
};

export function draw() {
  return {
    body: [
      'M12 5.8C14.6 5.8 15.4 7.8 15.6 9.8C16 12.2 19 13.4 19 17C19 20.2 16 22 12 22S5 20.2 5 17C5 13.4 8 12.2 8.4 9.8C8.6 7.8 9.4 5.8 12 5.8z',
    ],
    lines: ['M12 6V3.4'],
    solid: ['M12.6 4.4C13.4 2.2 15.6 1.6 18.4 2.2C17.8 4.8 15.6 5.6 12.6 4.4z'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pear', 'pears', 'green fruit', 'pear shaped', 'juicy pear', 'pear juice', 'autumn fruit',
    'fresh pear', 'yellow pear', 'fruit', 'pear flavour', 'orchard pear',
    'like an apple but longer', 'fat bottom thin top', 'bartlett', 'conference pear', 'bosc',
    'poached pear', 'shaped like a light bulb', 'body type wide hips', 'soft sweet fruit',
    'first food for baby', 'perry', 'pear tart',
  ],
  tr: [
    'armut', 'armut meyvesi', 'yeşil meyve', 'sarı armut', 'damla şekilli meyve', 'manav armut',
    'ankara armudu', 'armut suyu', 'sulu armut', 'güz meyvesi', 'taze armut', 'armudun sapı',
    'meyve tabağı armut', 'armutlu', 'elmaya benzeyen uzunca', 'altı şişman üstü ince',
    'ağzında dağılan', 'deveci armudu', 'santa maria armudu', 'ahlat', 'komposto', 'armut tatlısı',
    'ampul gibi meyve', 'armut piş ağzıma düş', 'kış armudu', 'kabızlığa iyi gelen',
    'bebeğe ilk meyve', 'armut ağacı',
  ],
};
