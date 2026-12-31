export const about = {
  name: { en: 'Broken heart', tr: 'Kırık kalp' },
  topic: 'Contact',
  sectors: ['books', 'software'],
  words: {
    en: ['heartbreak', 'breakup', 'heartache'],
    tr: ['kalp kırıklığı', 'ayrılık', 'kırılmış kalp'],
  },
};

/** The favorite heart in two halves, with one jagged line of air between them. */
export function draw() {
  return {
    body: [
      'M11.2 4.47L9.2 9.9L13.2 12.8L11.3 21L3.33 11.85A5.4 5.4 0 1 1 11.2 4.47z',
      'M13 4.278L11.2 9.1L15.2 12L13.36 19.4L13.7 19.85L20.67 11.85A5.4 5.4 0 1 0 13 4.278z',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'broken heart', 'heartbreak', 'breakup', 'heartache', 'end of a relationship', 'divorce',
    'unloved', 'i am hurt', 'sad love', 'split up', 'lost love', 'no longer a favorite',
    'cracked heart', 'we miss you', 'heart in two pieces', 'heart split in two', 'love is over',
    'dumped', 'unrequited love', 'sad love song', 'unlike', 'remove from favorites',
    'ex girlfriend',
  ],
  tr: [
    'kırık kalp', 'kalbim kırıldı', 'kalp kırıklığı', 'ayrılık', 'ayrıldık', 'aşk acısı', 'boşanma',
    'terk edildim', 'sevgiliden ayrılmak', 'ikiye bölünmüş kalp', 'üzgün aşk', 'bitti',
    'kırıldım sana', 'kalp kırmak', 'artık sevmiyorum', 'ortadan çatlak kalp', 'terk edilmek',
    'sevgilimden ayrıldım', 'kalbimi kırdın', 'karşılıksız aşk', 'beğenmekten vazgeç',
    'favoriden çıkar', 'aldatılmak', 'hayal kırıklığı', 'kalpte çatlak', 'zikzak çizgili kalp',
    'ilişki bitti', 'eski sevgili',
  ],
};
