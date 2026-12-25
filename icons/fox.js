import { circle, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Fox', tr: 'Tilki' },
  topic: 'Weather and nature',
  sectors: ['books', 'baby'],
  words: {
    en: ['vixen', 'red fox', 'clever', 'wildlife'],
    tr: ['kızıl tilki', 'kurnaz', 'yaban hayatı'],
  },
};

/** Tall ears, a pointed snout and cheeks in a second tone; the cat has a round chin. */
export function draw(p) {
  const head =
    'M12 6.8C13.2 6.8 14.3 6.6 15.2 6.1L20.6 1.8C21.6 5 21.6 7.8 20.8 10.2L22.2 14C18.8 15 16.6 17.2 14.4 20.4C13.7 21.4 13 22 12 22C11 22 10.3 21.4 9.6 20.4C7.4 17.2 5.2 15 1.8 14L3.2 10.2C2.4 7.8 2.4 5 3.4 1.8L8.8 6.1C9.7 6.6 10.8 6.8 12 6.8z';
  const cheek =
    'M22.2 14C17.2 12.4 14.2 14 13 19L13.4 21.5C13.8 21.3 14.1 20.9 14.4 20.4C16.6 17.2 18.8 15 22.2 14z';
  const pale = 'M19.6 13.8C16.4 13.2 14.2 15 13.4 18.8C15 16.6 17 14.8 19.6 13.8z';
  const nose =
    'M10 18.7C10.8 18.2 13.2 18.2 14 18.7C14.2 20.4 13.2 22 12 22C10.8 22 9.8 20.4 10 18.7z';
  const eyes = [circle(8.6, 11, 1.3), circle(15.4, 11, 1.3)];
  return {
    body: [head],
    dots: [...eyes, nose],
    solid: p.simple ? null : [cheek, mirrorPath(cheek)],
    selected: { body: [head], dots: [...eyes, pale, mirrorPath(pale)], solid: null },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fox', 'fox face', 'vixen', 'red fox', 'sly', 'sly as a fox', 'clever', 'cunning',
    'wild animal', 'forest animal', 'orange animal', 'bushy tail', 'wildlife', 'mascot',
    'what does the fox say', 'trickster', 'fox head', 'steals chickens', 'orange dog like animal',
    'aesop', 'kitsune', 'fennec', 'foxy', 'crafty', 'fox and the crow', 'pointy nose and ears',
    'fox cub', 'outsmart',
  ],
  tr: [
    'tilki', 'tilki yüzü', 'kurnaz', 'tilki gibi kurnaz', 'kızıl tilki', 'turuncu hayvan',
    'sivri kulaklı', 'yabani hayvan', 'orman hayvanı', 'sinsi', 'maskot tilki', 'masaldaki tilki',
    'kümese giren', 'cin gibi', 'tilki kuyruğu', 'açıkgöz', 'tavuklarımı yiyen',
    'tavuk çalan hayvan', 'kuyruğu kabarık kızıl hayvan', 'köpeğe benzeyen turuncu',
    'tilkinin dönüp dolaşacağı yer', 'kürkçü dükkanı', 'karga ile peynir', 'lafontaine',
    'ezop masalı', 'hinoğluhin', 'foks', 'yavru tilki', 'çöl tilkisi', 'sivri burunlu hayvan',
  ],
};
