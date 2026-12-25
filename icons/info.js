import { circle, dot } from '#draw';

export const about = {
  name: { en: 'Info', tr: 'Bilgi' },
  label: { en: 'Information', tr: 'Bilgi' },
  hint: { en: 'Just an explanation, nothing is wrong.', tr: 'Yalnız açıklama veriyor, sorun yok.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['information', 'tooltip'], tr: ['açıklama', 'ipucu'] },
  aliases: { sfSymbols: ['info.circle', 'info'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: ['M12 11.4V17'],
    dots: [dot(p, 12, 7.4)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'information', 'details', 'about', 'tooltip', 'hint', 'more info', 'learn more', 'circle i',
    'explanation', 'help text', 'what does this mean', 'good to know', 'for your information',
    'fyi', 'read the note', 'tell me more', 'small i in circle', 'background info',
    'what you should know', 'explain this', 'side note', 'about this item', 'key facts',
  ],
  tr: [
    'bilgi', 'bilgilendirme', 'info', 'açıklama', 'detaylı bilgi', 'yuvarlak içinde i', 'i harfi',
    'bu ne demek', 'ipucu', 'daha fazla bilgi', 'hakkında', 'not', 'ayrıntılar', 'bilgi al',
    'bilgi kutusu', 'açıklamayı göster', 'malumat', 'izahat', 'bilmeniz gerekenler',
    'okumadan geçme', 'kısa not düşelim', 'fikrim olsun', 'öğrenmek istiyorum', 'künye',
    'üstüne gelince çıkan yazı', 'konu hakkında açıklama', 'neymiş bu', 'biraz anlat', 'bilginize',
    'haberiniz olsun', 'açıklamayı oku', 'küçük yuvarlak i',
  ],
};
