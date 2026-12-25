import { circle } from '#draw';

export const about = {
  name: { en: 'Sad face', tr: 'Üzgün yüz' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['unhappy', 'disappointed', 'bad experience', 'frown'],
    tr: ['mutsuz', 'memnun kalmadım', 'sonuç bulunamadı', 'kötü deneyim'],
  },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    dots: [circle(8.6, 9.8, 1.4), circle(15.4, 9.8, 1.4)],
    details: ['M7.8 17A5 5 0 0 1 16.2 17'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sad', 'frowning face', 'frowny', 'not satisfied', 'dissatisfied', 'unhappy customer',
    'negative feedback', 'poor service', 'complaint', 'bad review', 'sorry', 'no results',
    'something went wrong', 'upset', 'feeling down', 'sorry to see you go', 'depressed',
    'i didnt like it', 'let down', 'mouth turned down',
  ],
  tr: [
    'asık surat', 'somurtan yüz', 'üzgünüm', 'üzüldüm', 'ağlamaklı', 'moralim bozuk', 'beğenmedim',
    'hayal kırıklığı', 'memnun değilim', 'mutsuz müşteri', 'olumsuz yorum', 'şikâyetim var',
    'kötü hizmet', 'kötü puan', 'bir şeyler ters gitti', 'aradığınızı bulamadık', 'maalesef',
    'canım sıkkın', 'keyifsiz', 'hizmetten memnun kalmadım', 'ağzı aşağı kıvrık yüz', 'suratı asık',
    'gidişinize üzüldük', 'aboneliği iptal eden', 'kendimi kötü hissediyorum', 'yazık oldu',
  ],
};
