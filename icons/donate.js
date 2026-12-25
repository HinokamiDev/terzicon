import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Donate', tr: 'Bağış' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['charity', 'volunteer', 'give', 'social responsibility', 'care'],
    tr: ['yardım et', 'gönüllü ol', 'sosyal sorumluluk', 'dayanışma'],
  },
};

/** A heart in an open hand. */
export function draw(p) {
  return {
    body: [
      'M13.4 11.6L8.8 7.2C7 5.4 7.6 2.6 9.8 2.1C11.4 1.8 12.7 2.6 13.4 4C14.1 2.6 15.4 1.8 17 2.1C19.2 2.6 19.8 5.4 18 7.2z',
    ],
    solid: [path(rect(1.8, 13, 3.4, 8.6), evenRadius(p, 0.9))],
    lines: [
      'M5.2 14.6H9C11 14.6 11.4 16.6 13.4 16.6H15.6',
      `M5.2 20.4H13.6C16 20.4 19.4 17.6 ${round(22 - capInset(p))} ${round(14.4 + capInset(p) * 0.6)}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'make a donation', 'how can i help', 'help those in need', 'heart in hand', 'give back',
    'sponsor a child', 'disaster relief', 'good cause', 'monthly giving', 'chip in', 'support us',
    'contribute', 'charity', 'donate', 'donation', 'handshake heart', 'solidarity', 'volunteer',
    'support cause', 'giving', 'kindness', 'partnership', 'fundraising', 'nonprofit',
  ],
  tr: [
    'bağış yapmak istiyorum', 'nasıl yardım edebilirim', 'ihtiyaç sahipleri', 'deprem yardımı',
    'sadaka', 'zekât', 'fitre', 'hayır', 'iane', 'avuç içinde kalp', 'kalp tutan el',
    'bir çocuğu okut', 'kampanyaya katıl', 'burs ver', 'düzenli bağışçı ol', 'dayanışma',
    'kalpli el sıkışma', 'bağış yap', 'yardımlaşma', 'destek ol', 'gönüllülük', 'hayır işi',
    'iyilik', 'sosyal sorumluluk', 'işbirliği', 'yardım kampanyası', 'bağışçı', 'kalpten anlaşma',
    'yardım etmek istiyorum', 'vakıf',
  ],
};
