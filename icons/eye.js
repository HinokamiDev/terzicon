import { circle } from '#draw';

export const about = {
  name: { en: 'Eye', tr: 'Göz' },
  label: { en: 'Show', tr: 'Göster' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['view', 'visibility', 'preview', 'show password', 'show'],
    tr: ['görünürlük', 'göster gizle', 'önizleme'],
  },
  aliases: { sfSymbols: ['eye'] },
};

export function draw(p) {
  return {
    body: [
      !p.sharp
        ? 'M2.2 13.2C1.9 12.5 1.9 11.5 2.2 10.8C4.2 6.9 7.9 4.4 12 4.4S19.8 6.9 21.8 10.8C22.1 11.5 22.1 12.5 21.8 13.2C19.8 17.1 16.1 19.6 12 19.6S4.2 17.1 2.2 13.2z'
        : 'M1.9 12C4.4 7.3 8 4.6 12 4.6S19.6 7.3 22.1 12C19.6 16.7 16 19.4 12 19.4S4.4 16.7 1.9 12z',
    ],
    dots: [circle(12, 12, 3.1)],
  };
}

export const options = { inkDots: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [ 'view', 'view this',
    'eye', 'view', 'show', 'visibility', 'preview', 'show password', 'see', 'quick view',
    'views count', 'reveal', 'look', 'eyeball', 'take a peek', 'see what i typed', 'unhide',
    'who viewed this', 'make visible', 'how will it look', 'have a look', 'gaze', 'vision',
    'unmask password', 'sight', 'look inside',
  ],
  tr: [
    'göz', 'görüntüle', 'göster', 'gör', 'şifreyi göster', 'önizleme', 'görünürlük', 'bak',
    'incele', 'görüntülenme sayısı', 'izlenme', 'gizli yazıyı aç', 'şifremi görmek istiyorum',
    'hızlı bakış', 'göz şekli', 'ne yazdığımı göremiyorum', 'parolamı göreyim', 'bir göz at',
    'nasıl görünecek', 'yayınlamadan önce bak', 'kaç kişi gördü', 'yıldızlı şifreyi aç', 'seyret',
    'bakış', 'açık göz', 'gizliyi görünür yap', 'ayrıntıya bak', 'görme', 'gözle',
    'içine bakmak istiyorum', 'ekranda görünsün',
  ],
};
