import { line, path } from '#draw';

export const about = {
  name: { en: 'Delete', tr: 'Sil' },
  hint: { en: 'Removed for good.', tr: 'Kalıcı olarak kaldırılıyor.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['remove', 'trash', 'bin', 'deactivate'],
    tr: ['çöp', 'çöp kutusu', 'kaldır', 'hesabı sil'],
  },
  aliases: { sfSymbols: ['trash'], lucide: ['trash-2'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const a = p.roundCaps ? 2.4 + half : 2.4;
  const y = 5.6;
  return {
    body: [
      path(
        [
          [4.6, y, 0],
          [19.4, y, 0],
          [18.4, 22],
          [5.6, 22],
        ],
        p,
      ),
    ],
    lines: [
      `M${a} ${y}H${24 - a}`,
      line(
        [
          [8.4, y],
          [8.4, 2 + half, 0.6],
          [15.6, 2 + half, 0.6],
          [15.6, y],
        ],
        p,
      ),
    ],
    details: [p.simple ? 'M12 10.8V17' : 'M9.9 10.6V17M14.1 10.6V17'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'delete', 'trash', 'bin', 'remove', 'trash can', 'garbage', 'discard', 'erase', 'delete item',
    'rubbish bin', 'throw away', 'remove item', 'waste basket', 'get rid of it',
    'dont need this anymore', 'wipe', 'added by mistake', 'permanently remove', 'dustbin', 'junk',
    'dump it', 'clear this out', 'take it off the list', 'scrap it', 'delete forever',
    'wastebasket', 'garbage can', 'waste bin', 'rubbish', 'recycle bin', 'waste paper basket',
  ],
  tr: [
    'sil', 'çöp kutusu', 'çöp', 'kaldır', 'at', 'hesabı sil', 'çöpe at', 'kalıcı olarak sil',
    'yok et', 'listeden çıkar', 'bunu istemiyorum', 'temizle', 'çöp tenekesi', 'silme', 'kayıt sil',
    'kurtulmak istiyorum', 'gözüm görmesin', 'artık lazım değil', 'ortadan kaldır', 'imha et',
    'yanlışlıkla ekledim', 'çöp sepeti', 'çöp kovası', 'geri gelmesin', 'tamamen gitsin',
    'bu kaydı yok say', 'kapaklı kova', 'hesabımdan uçur', 'listeden at', 'eskileri ayıkla',
    'sonsuza kadar kaldır', 'silinenler', 'atık kutusu', 'kağıt sepeti', 'geri dönüşüm kutusu',
  ],
};
