import { maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Like', tr: 'Beğen' },
  hint: { en: 'A comment or post is liked.', tr: 'Yorum ya da içerik beğeniliyor.' },
  topic: 'Contact',
  sectors: ['core'],
  words: { en: ['thumbs up'], tr: ['beğeni', 'başparmak'] },
  aliases: { sfSymbols: ['hand.thumbsup'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8, 10.8, 0.3],
          [11.8, 2.4, 0.6],
          [15.2, 4.4],
          [14.6, 9, 0.3],
          [21.8, 9],
          [20.4, 21],
          [8, 21],
        ],
        p,
      ),
    ],
    solid: [path(rect(2, 10.8, 3.8, 10.2), maxRadius(p, 1.2))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'like', 'thumbs up', 'thumb', 'upvote', 'approve', 'helpful', 'agree', 'good job', 'i like it',
    'plus one', 'positive feedback', 'recommend', 'love this', 'well said', 'this helped me',
    'yes it was useful', 'finger pointing up fist', 'nice one', 'kudos', 'okay sign', 'satisfied',
    'vote for it', 'im happy with this', 'great work', 'thumb up', 'thumbs', 'hand gesture',
    'positive', 'feedback', 'vote', 'nice', 'okay gesture', 'rate',
  ],
  tr: [
    'beğen', 'beğeni', 'başparmak', 'baş parmak yukarı', 'beğendim', 'tamamdır', 'bence de',
    'olumlu', 'like at', 'güzel olmuş', 'onaylıyorum', 'faydalı buldum', 'artı oy', 'süper',
    'hoşuma gitti', 'eline sağlık', 'sevdim bunu', 'bravo', 'aferin', 'iyi olmuş', 'katılıyorum',
    'işime yaradı', 'yardımcı oldu mu evet', 'okey işareti', 'yukarı kalkık parmak',
    'memnun kaldım', 'on numara', 'tavsiye ederim', 'takdir ettim', 'oy ver', 'parmak',
    'el işareti', 'parmak kaldır', 'iyi iş', 'fena değil',
  ],
};
