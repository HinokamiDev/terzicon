import { maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Dislike', tr: 'Beğenme' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['thumbs down', 'not helpful', 'bad', 'unhappy', 'downvote'],
    tr: ['beğenmedim', 'aşağı parmak', 'kötü yorum', 'memnun değilim', 'işime yaramadı'],
  },
  aliases: { sfSymbols: ['hand.thumbsdown'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8, 2.4],
          [20.4, 2.4],
          [21.8, 14.4],
          [14.6, 14.4, 0.3],
          [15.2, 19],
          [11.8, 21, 0.6],
          [8, 12.6, 0.3],
        ],
        p,
      ),
    ],
    solid: [path(rect(2, 2.4, 3.8, 10.2), maxRadius(p, 1.2))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'i hate it', 'not for me', 'dont recommend', 'would not buy again', 'waste of money',
    'didnt help', 'not useful', 'terrible', 'hand pointing down thumb', 'not a fan',
    'was this helpful no', 'disappointed', 'thumbs down', 'dislike', 'downvote', 'bad',
    'not helpful', 'disapprove', 'negative feedback', 'no good', 'reject', 'poor rating',
    'thumb down', 'vote down',
  ],
  tr: [
    'hiç beğenmedim', 'işe yaramaz', 'çok kötü çıktı', 'pişman oldum', 'tavsiye etmem', 'almayın',
    'bu öneriyi sevmedim', 'bana göre değil', 'baş parmağı ters el', 'sevmedim', 'yararlı olmadı',
    'bu bilgi işinize yaradı mı', 'olumsuz geri bildirim', 'berbattı', 'beğenmedim', 'beğenme',
    'baş parmak aşağı', 'olumsuz oy', 'kötü', 'hoşuma gitmedi', 'eksi oy', 'faydalı değildi',
    'işime yaramadı', 'onaylamıyorum', 'reddet', 'kötü yorum', 'memnun kalmadım', 'olmaz bu',
    'berbat',
  ],
};
