import { circle, line, noRadius } from '#draw';

export const about = {
  name: { en: 'Success', tr: 'Tamam' },
  label: { en: 'Done', tr: 'Tamamlandı' },
  hint: { en: 'The task finished successfully.', tr: 'İşlem başarıyla bitti.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['check circle', 'completed', 'done'],
    tr: ['başarılı', 'tamamlandı işareti', 'onaylandı'],
  },
  aliases: { sfSymbols: ['checkmark.circle'], lucide: ['circle-check', 'circle-check-big'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: [
      line(
        [
          [7.2, 12.4],
          [10.6, 15.8],
          [16.8, 8.8],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'success', 'completed', 'check circle', 'successful', 'all done', 'complete', 'order confirmed',
    'payment successful', 'finished', 'saved successfully', 'it worked', 'passed', 'circle tick',
    'did it go through', 'order received', 'thank you message', 'booking confirmed', 'all set',
    'message sent', 'we got it', 'green circle', 'mission accomplished', 'youre all set',
    'went well', 'youre in',
  ],
  tr: [
    'tamam', 'başarılı', 'tamamlandı', 'işlem başarılı', 'onaylandı', 'yuvarlak içinde tik', 'oldu',
    'her şey yolunda', 'siparişiniz alındı', 'ödeme tamam', 'bitti', 'halledildi', 'kaydedildi',
    'başarıyla gerçekleşti', 'daire tik', 'geçti mi ödemem', 'siparişim oldu mu', 'sorunsuz bitti',
    'mesajınız ulaştı', 'teşekkürler aldık', 'kayıt tamamlandı', 'hepsi hazır', 'doğrulandı',
    'muvaffak', 'yeşil yuvarlak', 'talebiniz alındı', 'iş bitti', 'sonuca ulaştı', 'hayırlı olsun',
    'başardın', 'rezervasyon onaylandı',
  ],
};
