import { line, path } from '#draw';

export const about = {
  name: { en: 'Save', tr: 'Kaydet' },
  hint: { en: 'The changes are stored.', tr: 'Yapılan değişiklik saklanıyor.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['floppy'], tr: ['disket'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.6, 2.6],
          [16.4, 2.6, 0.4],
          [21.4, 7.6, 0.4],
          [21.4, 21.4],
          [2.6, 21.4],
        ],
        p,
      ),
    ],
    details: [
      'M7.6 2.6V7.8H14.6',
      line(
        [
          [7, 21.4],
          [7, 13.6, 0.4],
          [17, 13.6, 0.4],
          [17, 21.4],
        ],
        p,
      ),
    ],
    cutouts: [
      'M7.6 0V7.8H14.6',
      line(
        [
          [7, 24],
          [7, 13.6, 0.4],
          [17, 13.6, 0.4],
          [17, 24],
        ],
        p,
      ),
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'save', 'floppy disk', 'save changes', 'keep', 'store', 'save draft', 'save file', 'diskette',
    'apply changes', 'dont lose my work', 'save settings', 'keep my changes', 'remember this',
    'old computer disk', 'save and exit', 'save progress', 'store it for me', 'commit changes',
    'save my work', 'keep this version', 'record it', 'finish later', 'write to disk',
    'retro storage', 'old computer', 'magnetic disk', 'save button',
  ],
  tr: [
    'kaydet', 'disket', 'değişiklikleri kaydet', 'floppy', 'sakla', 'kayıt et',
    'güncellemeyi sakla', 'taslak olarak kaydet', 'yaptığım kaybolmasın', 'kare disket',
    'ayarları kaydet', 'bilgileri kaydet', 'muhafaza et', 'kaydetme', 'tamamla ve kaydet',
    'emeğim boşa gitmesin', 'yazdıklarım silinmesin', 'bunu tut', 'hafızaya al', 'depola',
    'böyle kalsın', 'son halini koru', 'sonra devam edeceğim', 'eski bilgisayar disketi',
    'girdiğim bilgiler dursun', 'kaydedip çık', 'unutmasın bunu', 'formu kaydet',
    'yaptıklarımı sakla', 'belleğe yaz', 'kayda geçir', 'kayıt diski', 'eski disk',
    'bilgisayar disketi', 'kare disk', 'veriyi sakla', 'eski bilgisayar', 'nostalji depolama',
    'dosyayı diske yaz', 'yedek disketi', 'manyetik disk', 'kaydetme aracı', 'disk',
  ],
};
