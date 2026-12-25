import { maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Gift', tr: 'Hediye' },
  label: { en: 'Gifts', tr: 'Hediyeler' },
  hint: { en: 'A gift or gift wrap.', tr: 'Hediye ya da hediye paketi.' },
  topic: 'Price and offers',
  sectors: ['shopping'],
  words: {
    en: ['gifts', 'gift card', 'present'],
    tr: ['hediye kartı', 'hediye seti', 'hediye paketi', 'hediye çeki'],
  },
  aliases: { sfSymbols: ['gift'] },
};

export function draw(p) {
  return {
    body: [path(rect(3.4, 11, 17.2, 11), p)],
    lines: [
      path(rect(2 + p.weight / 2, 6.6 + p.weight / 2, 20 - p.weight, 4.6), maxRadius(p, 1)),
      'M12 6.8C9 6.8 7 5.8 7 4.2C7 2.4 10.6 2 12 6.8',
      'M12 6.8C15 6.8 17 5.8 17 4.2C17 2.4 13.4 2 12 6.8',
    ],
    details: ['M12 11V22'],
    cutouts: ['M12 9V24'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'gift', 'present', 'gift box', 'gift card', 'voucher', 'surprise', 'birthday present',
    'gift wrap', 'send a gift', 'free gift', 'giftbox', 'reward', 'something for my mom',
    'what should i buy her', 'box with a bow', 'wrap it for me', 'christmas present',
    'make someone happy', 'freebie', 'free with purchase', 'gift note', 'ribbon on box', 'giveaway',
    'valentines day',
  ],
  tr: [
    'hediye', 'hediye paketi', 'armağan', 'hediye kartı', 'fiyonklu kutu', 'doğum günü hediyesi',
    'sürpriz', 'hediye çeki', 'hediye seti', 'hediye göndermek istiyorum', 'ücretsiz hediye',
    'kurdeleli kutu', 'hediyelik', 'birine armağan', 'annem için bir şey', 'sevdiğime ne alsam',
    'yılbaşı hediyesi', 'paket yapılsın mı', 'eli boş gitmeyeyim', 'jest', 'hediye olarak gönder',
    'üstünde fiyonk olan', 'puanla ödül kazan', 'bedava yanında geliyor', 'promosyon', 'mükafat',
    'çam sakızı çoban armağanı', 'anneler günü', 'bana ne aldın', 'hediye notu ekle',
  ],
};
