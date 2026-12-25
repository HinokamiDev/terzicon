import { movePath, rotatePath } from '#draw';

export const about = {
  name: { en: 'Bacon', tr: 'Bacon' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['rasher', 'streaky bacon', 'pork strips'],
    tr: ['beykın', 'tütsülenmiş et', 'et şeridi'],
  },
};

export function draw(p) {
  const tilt = (d) => movePath(rotatePath(d, 25), 1, 0.8, 0.92);
  const streak = tilt(
    'M10.9 2.6C9.3 4.8 9.2 6.2 10.8 8.6C12.4 11 12.4 12.6 10.8 15.2C9.4 17.6 9.4 19.4 10.9 21.4L13.8 21.4C12.2 19.4 12 17.6 13.4 15.2C14.8 12.6 14.8 11 13.4 8.6C11.8 6.2 12 4.8 13.8 2.6z',
  );
  const longStreak = tilt(
    'M12.4 0.6C9.2 4.6 9 6 10.8 8.6C12.4 11 12.4 12.6 10.8 15.2C9.2 17.8 9.4 19.6 12.4 23.4L15.4 23.4C12 19.6 11.9 17.8 13.4 15.2C14.8 12.6 14.8 11 13.4 8.6C11.7 6 12 4.6 15.4 0.6z',
  );
  return {
    // One wide streak of meat between two strips of fat; the ends are cut straight.
    body: [
      tilt(
        'M6.4 2C4.4 4.6 4.4 6.2 6 8.6C7.6 11 7.6 12.6 6 15.2C4.6 17.6 4.6 19.4 6.4 22L18.4 22C16.6 19.4 16.6 17.6 18 15.2C19.6 12.6 19.6 11 18 8.6C16.4 6.2 16.4 4.6 18.4 2z',
      ),
    ],
    details: p.simple
      ? [
          tilt(
            'M12.4 1C10.4 4.6 10.4 6.2 12 8.6C13.6 11 13.6 12.6 12 15.2C10.6 17.6 10.6 19.4 12.4 23',
          ),
        ]
      : null,
    dots: p.simple ? null : [streak],
    // Filled, the streak runs past both ends; otherwise a hair of the edge stays behind.
    selected: p.simple ? {} : { dots: [longStreak] },
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rasher', 'streaky bacon', 'pork', 'crispy bacon', 'smoked meat', 'breakfast meat',
    'contains pork', 'meat strips', 'fried bacon', 'bacon and eggs', 'smoky', 'bacon strips',
    'sizzling in the pan', 'burger topping', 'english breakfast', 'goes with eggs',
    'wavy red and white strip', 'smells great in the morning', 'i dont eat pork', 'turkey bacon',
    'beef bacon', 'blt', 'pancetta', 'cured meat', 'deli counter', 'add extra topping',
    'diner breakfast',
  ],
  tr: [
    'domuz pastırması', 'et dilimi', 'kızarmış dilim', 'kahvaltılık et', 'tütsülenmiş et',
    'domuz eti', 'domuz içerir', 'çıtır et', 'hamburger malzemesi', 'brunch', 'sabah kahvaltısı',
    'yağlı et şeridi', 'dalgalı şerit', 'füme et', 'tavada cızırdayan et', 'yumurtanın yanına',
    'ince dilim et', 'yumurtanın yanında kızaran', 'serpme amerikan kahvaltısı',
    'dalga dalga et dilimi', 'bekın', 'pastırmaya benzeyen', 'dana beykın', 'hindi beykın',
    'jambon', 'domuz ürünü istemiyorum', 'sandviçe ekstra et', 'çıtır çıtır', 'tütsülü',
    'füme dana', 'otel açık büfesi',
  ],
};
