import { circle } from '#draw';

export const about = {
  name: { en: 'Smile', tr: 'Gülen yüz' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['happy', 'satisfied', 'emoji', 'smiley', 'good mood'],
    tr: ['mutlu', 'memnun müşteri', 'ifade', 'emoji ekle'],
  },
  aliases: { sfSymbols: ['face.smiling'] },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    dots: [circle(8.6, 9.8, 1.4), circle(15.4, 9.8, 1.4)],
    details: ['M7.6 14.4A5.2 5.2 0 0 0 16.4 14.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'smiling face', 'happy face', 'grin', 'happy customer', 'customer satisfaction',
    'positive feedback', 'great experience', 'joy', 'cheerful', 'pleased', 'i like it', 'add emoji',
    'emoticon', 'reaction', 'how do you feel', 'feeling good', 'friendly service',
    'two eyes and a smile', 'all good', 'glad',
  ],
  tr: [
    'gülümse', 'tebessüm', 'gülücük', 'neşeli yüz', 'sevinçli', 'sevindim', 'keyfim yerinde',
    'memnunum', 'çok beğendim', 'iyi deneyim', 'mutlu müşteri', 'müşteri memnuniyeti',
    'olumlu yorum', 'güler yüz', 'güler yüzlü hizmet', 'nasıl hissediyorsun', 'ruh hâli iyi',
    'duygu ifadesi', 'surat ifadesi ekle', 'yuvarlak yüz', 'iki göz ve gülen ağız',
    'her şey yolunda', 'hizmetimizden memnun kaldınız mı', 'yüzüm gülüyor', 'hoşuma gitti',
  ],
};
