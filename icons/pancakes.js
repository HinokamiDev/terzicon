import { ellipse } from '#draw';

export const about = {
  name: { en: 'Pancakes', tr: 'Pankek' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['hotcakes', 'flapjacks', 'griddle cakes'], tr: ['krep', 'akıtma', 'tava keki'] },
};

export function draw() {
  return {
    // Seen from above the edge, so that the butter lies on top and the stack is not a burger.
    body: [ellipse(10, 4.9, 0, 12, 7.2)],
    dots: ['M12 4.4L15.6 6.2L12 8L8.4 6.2z'],
    // The upper line stops for the syrup that runs over it.
    lines: [
      'M3 12.4C4.2 14.6 6.6 15.8 9.8 16.1',
      'M18.9 14.5C19.8 14 20.6 13.3 21 12.4',
      'M3 17.2C4.2 19.6 7.6 21 12 21S19.8 19.6 21 17.2',
    ],
    solid: [
      'M11.4 11.4L17.2 10.4V15.4A1.7 1.7 0 0 1 13.8 15.4V13.6C13.8 12.4 12.8 11.6 11.4 11.4z',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pancakes', 'pancake stack', 'crepe', 'hotcakes', 'flapjacks', 'breakfast', 'syrup',
    'griddle cakes', 'sweet breakfast', 'buttermilk pancakes', 'maple syrup', 'butter on top',
    'sunday brunch', 'fluffy pancakes', 'breakfast in bed', 'stack of round things',
    'american breakfast', 'diner breakfast', 'weekend breakfast', 'batter in a pan',
    'drizzled with honey', 'shrove tuesday', 'short stack', 'all day breakfast', 'banana pancakes',
    'protein pancakes', 'flip it in the pan',
  ],
  tr: [
    'pankek', 'krep', 'kahvaltı tatlısı', 'üst üste krep', 'şuruplu pankek', 'brunch',
    'tereyağlı pankek', 'hafta sonu kahvaltısı', 'pankek kulesi', 'tava keki', 'tatlı kahvaltı',
    'hamur işi', 'akçaağaç şurubu', 'ballı pankek', 'üstünde tereyağı', 'puf puf pankek',
    'pazar sabahı yapılan', 'üst üste yuvarlak hamur', 'tavada yuvarlak hamur',
    'amerikan kahvaltısı', 'penkeyk', 'pankeyk', 'pancake', 'cızlama', 'kaygana', 'reçelle yenen',
    'çocuklar kahvaltı etmiyor', 'üzerinden bal akan', 'muzlu pankek', 'yulaflı pankek',
    'serpme kahvaltı', 'kahvaltı menüsü',
  ],
};
