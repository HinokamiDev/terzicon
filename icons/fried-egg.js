import { capInset, circle, movePath, round } from '#draw';

export const about = {
  name: { en: 'Fried egg', tr: 'Sahanda yumurta' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['sunny side up', 'eggs', 'egg yolk', 'breakfast egg'],
    tr: ['göz yumurta', 'yağda yumurta', 'kahvaltı', 'yumurta sarısı'],
  },
};

const WHITE =
  'M9.6 8.7C11.2 8.2 12.2 9.5 13.6 9.7C15 9.9 15.8 11 15.4 12.4C15.1 13.6 15.9 14.4 15.4 15.8C14.8 17.4 13.2 17 12 17.8C10.7 18.7 9.1 18.7 8.2 17.4C7.5 16.4 6.1 16.3 5.6 14.9C5.1 13.5 6.3 12.7 6.5 11.5C6.8 10 8 9.2 9.6 8.7z';

/** Seen from above in its pan; without the pan it is the egg of the set. */
export function draw(p) {
  const end = capInset(p) * 0.7;
  // Next to bold text the white shrinks a little to stay clear of the rim.
  const white = p.simple ? movePath(WHITE, 0.84, 1.08, 0.92) : WHITE;
  return {
    body: [circle(10.5, 13.5, 8.5)],
    dots: [`${white}M12.7 13.4A2.2 2.2 0 0 0 8.3 13.4A2.2 2.2 0 0 0 12.7 13.4z`],
    lines: [`M16.8 7.2L${round(22 - end)} ${round(2 + end)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fried eggs', 'sunny side up egg', 'over easy', 'egg white', 'runny yolk', 'egg on toast',
    'full breakfast', 'english breakfast', 'breakfast menu', 'brunch', 'cook an egg',
    'crack an egg', 'pan fried egg', 'contains egg', 'egg allergy', 'protein breakfast',
    'bacon and eggs', 'omelette', 'yellow circle on white', 'egg in a pan', 'diner breakfast',
    'morning meal', 'white blob yellow middle', 'egg cooked flat', 'looks like an eye',
    'egg on a burger', 'sizzling egg',
  ],
  tr: [
    'sahanda', 'tavada yumurta', 'tereyağında yumurta', 'sucuklu yumurta', 'pastırmalı yumurta',
    'kırılmış yumurta', 'yumurta kırmak', 'yumurtanın sarısı', 'yumurtanın beyazı', 'akışkan sarı',
    'serpme kahvaltı', 'kahvaltı tabağı', 'kahvaltı menüsü', 'menemen', 'omlet', 'yumurta alerjisi',
    'pazar kahvaltısı', 'yumurta pişirmek', 'beyazın ortasında sarı', 'sarısı akan yumurta',
    'sabah yemeği', 'tava yumurtası', 'rafadan', 'iki yumurta kır', 'yanında zeytin peynir',
    'ortası sarı kenarı beyaz', 'yayılmış yumurta', 'tavaya kırılan', 'göz gibi yumurta',
    'kenarı çıtır yumurta',
  ],
};
