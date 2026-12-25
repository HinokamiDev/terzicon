import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Snowman', tr: 'Kardan adam' },
  topic: 'Weather and nature',
  sectors: ['baby', 'travel'],
  words: { en: ['frosty', 'winter', 'build a snowman'], tr: ['kış', 'kar tatili', 'havuç burun'] },
};

export function draw(p) {
  const c = capInset(p);
  return {
    body: [circle(12, 16.8, 5.2), circle(12, 9, 4.7)],
    solid: [
      path(rect(8.6, 1.8, 6.8, 4), evenRadius(p, 0.8)),
      path(rect(6.4, 4, 11.2, 1.9), evenRadius(p, 0.8)),
      'M11.8 8L19 9.9L11.8 10.8z',
    ],
    dots: p.simple ? [circle(12, 16.9, 1.3)] : [circle(12, 15.6, 1), circle(12, 18.6, 1)],
    lines: [
      `M7 15.4L${round(2 + c)} ${round(12 + c)}`,
      `M17 15.4L${round(22 - c)} ${round(12 + c)}`,
    ],
    selected: { gap: ['M10.4 6.6L21.6 9.7L10.4 12.3z'] },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'snowman', 'winter', 'frosty', 'cold', 'snowy', 'holiday season', 'carrot nose', 'winter sale',
    'snow day', 'build a snowman', 'snowball', 'play in the snow', 'winter fun', 'stick arms',
    'first snow', 'winter holiday', 'snow figure', 'ski holiday', 'freezing outside', 'olaf',
    'coal eyes', 'melting man', 'roll big snowballs', 'made of snow', 'guy with a top hat',
    'school closed for snow', 'christmas card figure', 'do you wanna build one',
    'winter wonderland', 'white round fellow', 'winter festival',
  ],
  tr: [
    'kardan adam', 'kış', 'soğuk hava', 'kış tatili', 'havuç burunlu', 'karla oynamak',
    'kış kampanyası', 'kış sezonu', 'üç kartopu', 'kar tatili', 'kartopu', 'kardan adam yapmak',
    'ilk kar', 'okullar tatil', 'kış eğlencesi', 'sömestir', 'çubuk kollu', 'dışarısı buz gibi',
    'kayak tatili', 'kardan heykel', 'kömür gözlü', 'kafasında kova olan', 'atkılı kar adam',
    'bahçede kar topladık', 'eriyen adam', 'kar yağınca yapılan', 'kardanadam', 'okul tatil oldu',
    'eldivenle kar yuvarlamak', 'noel kartı figürü', 'uludağ', 'yarı yıl tatili', 'kış şenliği',
    'beyaz tombul adam',
  ],
};
