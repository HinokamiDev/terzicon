export const about = {
  name: { en: 'Theater', tr: 'Tiyatro' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['theatre', 'drama', 'stage', 'show', 'performance', 'comedy'],
    tr: ['oyun', 'sahne', 'gösteri', 'tiyatro maskesi', 'etkinlik'],
  },
  aliases: { sfSymbols: ['theatermasks'] },
};

export function draw() {
  return {
    body: [
      'M2.6 4.6C2.6 3.8 3.4 3.2 4.2 3.5C9.4 5.2 14.6 5.2 19.8 3.5C20.6 3.2 21.4 3.8 21.4 4.6V11C21.4 17.4 16.8 22 12 22S2.6 17.4 2.6 11z',
    ],
    details: [
      'M6.6 10.4C7.4 9.2 9.2 9.2 10 10.4M14 10.4C14.8 9.2 16.6 9.2 17.4 10.4',
      'M7.6 14.4A5.4 5.4 0 0 0 16.4 14.4',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'go to the theatre', 'happy and sad masks', 'two masks', 'actor', 'play tonight',
    'acting class', 'theatre tickets', 'arts and culture', 'playhouse', 'curtain up', 'musical',
    'opening night', 'theater', 'theatre', 'masks', 'comedy', 'tragedy', 'stage', 'play',
    'performing arts', 'acting', 'show', 'theatre ticket',
  ],
  tr: [
    'sahneye çıkmak', 'bu akşam oyuna gidelim', 'iki maske', 'ağlayan yüz gülen yüz',
    'tiyatroya gitmek istiyorum', 'oyuncu', 'rol yapmak', 'müsamere', 'temaşa', 'kültür sanat',
    'şehir tiyatrosu', 'sahne tozu', 'prömiyer', 'çocuk oyunu', 'bilet al oyun izle', 'tiyatro',
    'tiyatro maskeleri', 'sahne', 'oyun izle', 'drama', 'komedi', 'trajedi', 'gülen ağlayan maske',
    'oyunculuk', 'sahne sanatları', 'tiyatro bileti', 'gösteri', 'perde açılıyor',
    'sanat etkinliği',
  ],
};
