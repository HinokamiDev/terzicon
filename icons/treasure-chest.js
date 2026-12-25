import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Treasure chest', tr: 'Hazine sandığı' },
  topic: 'Games and culture',
  sectors: ['books', 'finance'],
  words: { en: ['treasure', 'loot', 'pirate chest'], tr: ['hazine', 'define', 'ganimet'] },
};

/** Round lid, iron straps and a lock on the seam. */
export function draw(p) {
  return {
    body: ['M2 21V10.4A7.4 7.4 0 0 1 9.4 3H14.6A7.4 7.4 0 0 1 22 10.4V21z'],
    solid: [path(rect(9.4, 9, 5.2, 6), evenRadius(p, 1.2))],
    details: ['M2 11.4H22'],
    fineLines: p.simple ? null : ['M6.5 4.8V20M17.5 4.8V20'],
    selected: { fineLines: null, gap: ['M8 7.6H16V16.4H8z'] },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'treasure chest', 'treasure', 'chest', 'loot', 'reward chest', 'pirate treasure', 'riches',
    'jewels', 'bounty', 'game reward', 'loot box', 'hoard', 'open the chest', 'hidden treasure',
    'treasure hunt', 'daily reward', 'wooden chest', 'locked chest', 'mystery box',
    'x marks the spot', 'buried gold', 'found a fortune', 'box full of gold',
    'old trunk with a lock', 'coffer', 'pirate loot', 'strike it rich', 'scavenger hunt',
    'unlock rewards', 'antique trunk', 'open and win',
  ],
  tr: [
    'hazine sandığı', 'hazine', 'sandık', 'define', 'altın sandığı', 'ganimet', 'ödül sandığı',
    'mücevher', 'korsan hazinesi', 'ödül kazan', 'sürpriz kutu', 'oyun ödülü', 'defineci',
    'kıymetli eşyalar', 'sandığı aç', 'hazine avı', 'günlük ödül', 'ahşap sandık', 'kilitli sandık',
    'çeyiz sandığı', 'gömü buldum', 'zengin olmak', 'içi altın dolu sandık',
    'kapağı yuvarlak tahta kutu', 'korsanın sakladığı', 'haritada çarpıyla gösterilen',
    'hazine haritası', 'hazine avcılığı', 'gömülü altın', 'yadigar', 'kasadan çıkan ödül',
    'sandık aç kazan', 'çocuklar için hazine oyunu', 'sürpriz ödüller', 'antika sandık',
  ],
};
