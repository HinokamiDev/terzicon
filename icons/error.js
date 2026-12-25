import { dot, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Error', tr: 'Hata' },
  hint: { en: 'Something failed.', tr: 'İşlem başarısız oldu.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['failed', 'invalid'], tr: ['başarısız', 'geçersiz', 'ünlem'] },
  aliases: {
    sfSymbols: ['exclamationmark.octagon', 'exclamationmark.circle'],
    lucide: [
      'circle-exclamation-point',
      'octagon-exclamation-point',
      'octagon-alert',
      'circle-alert',
      'alert-circle',
    ],
  },
};

/** An octagon, so that it differs in outline from info (circle) and warning (triangle). */
export function draw(p) {
  return {
    body: [
      path(
        [
          [7.9, 2],
          [16.1, 2],
          [22, 7.9],
          [22, 16.1],
          [16.1, 22],
          [7.9, 22],
          [2, 16.1],
          [2, 7.9],
        ],
        evenRadius(p, 1.1),
      ),
    ],
    details: ['M12 6.6V12.8'],
    dots: [dot(p, 12, 16.8)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'error', 'failed', 'failure', 'invalid', 'something went wrong', 'not found', 'page not found',
    'declined', 'problem', 'exclamation', 'fault', 'unsuccessful', 'broken', 'payment failed',
    'card was rejected', 'try again', 'wrong password', 'it wont work', 'oops',
    'required field missing', 'dead link', 'couldnt save', 'check your entry', 'not accepted',
    'bad request', 'crashed',
  ],
  tr: [
    'hata', 'başarısız', 'geçersiz', 'olmadı', 'bir sorun oluştu', 'ünlem', 'sayfa bulunamadı',
    'işlem yapılamadı', 'yanlış giriş', 'reddedildi', 'ödeme alınamadı', 'arıza', 'çalışmıyor',
    'kırmızı ünlem', 'bir şeyler ters gitti', 'kart geçmedi', 'girdiğim kod yanlış',
    'sayfa açılmadı', 'siparişim oluşmadı', 'neden kabul etmiyor', 'eksik doldurdum',
    'şifre yanlış diyor', 'tekrar deneyin', 'aksilik oldu', 'dikkat', 'zorunlu alan boş',
    'kırık bağlantı', 'yanlışlık var', 'muvaffak olunamadı', 'sistem cevap vermiyor',
    'lütfen kontrol edin', 'bağlantı koptu',
  ],
};
