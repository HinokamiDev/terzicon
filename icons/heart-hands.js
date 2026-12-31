import { HEART, mirrorPath, movePath } from '#draw';

export const about = {
  name: { en: 'Heart hands', tr: 'Elle kalp' },
  topic: 'Contact',
  sectors: ['health', 'software'],
  words: {
    en: ['hand heart', 'love gesture', 'hands making a heart'],
    tr: ['kalp yapan eller', 'ellerle kalp', 'sevgi işareti'],
  },
};

/** The fingers bend over the heart and the thumbs close it below; the cuffs come from the corners. */
export function draw() {
  const cuff = 'M3.2 16.5L6 19.7L4.6 21L1.8 17.8z';
  return {
    body: [
      'M12 5.8C11.2 4.4 10 3.5 8.6 3.2A2 2 0 0 0 5.4 3.2A2 2 0 0 0 3 5.4A2 2 0 0 0 2 8.4C2 11.4 3 13.6 4.2 15.6L7 18.8C8.6 18.8 10.6 19.6 12 18.4' +
        'C13.4 19.6 15.4 18.8 17 18.8L19.8 15.6C21 13.6 22 11.4 22 8.4A2 2 0 0 0 21 5.4A2 2 0 0 0 18.6 3.2A2 2 0 0 0 15.4 3.2C14 3.5 12.8 4.4 12 5.8z',
    ],
    holes: [movePath(HEART, 6.7, 5.9, 0.44)],
    details: ['M12 5V8.4M12 14.8V19'],
    solid: [cuff, mirrorPath(cuff)],
  };
}

export const options = { maxWeight: 1.8 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'heart hands', 'hand heart', 'hands making heart', 'love gesture', 'love you',
    'thank you with love', 'made with love', 'togetherness', 'gratitude', 'affection',
    'community love', 'heart with fingers', 'sending love', 'love you all', 'big thanks',
    'two hands heart', 'love you sign', 'show some love', 'fan love', 'kpop heart',
    'taylor swift sign', 'goal celebration heart', 'fingers making love shape',
    'hands joined in love',
  ],
  tr: [
    'elle kalp', 'ellerle kalp', 'kalp yapan eller', 'iki elle kalp', 'parmaklarla kalp',
    'elden kalp', 'sevgi işareti', 'sevgiyle', 'sevgilerimle', 'seni seviyorum', 'sizi seviyoruz',
    'sevgiyle yapıldı', 'minnettarlık', 'çok teşekkürler', 'kalpten teşekkür',
    'parmaklarla kalp yapmak', 'seni seviyorum işareti', 'taraftara kalp', 'sevgiler',
    'teşekkürler sevgiyle', 'ellerini birleştirip kalp', 'gol sevinci kalp', 'kalp hareketi',
    'konserde yapılan kalp', 'sevgi göstermek', 'fan sevgisi', 'minnettarım', 'gönüllülük',
  ],
};
