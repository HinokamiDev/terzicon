import { circle, round } from '#draw';

export const about = {
  name: { en: 'Mention', tr: 'Bahset' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['at sign', 'tag someone', 'username', 'at symbol'],
    tr: ['et işareti', 'kullanıcı adı', 'etiketle', 'adresteki işaret'],
  },
  aliases: { sfSymbols: ['at'] },
};

export function draw(p) {
  const r = round(10 - p.weight / 2);
  const q = round((r - 3.7) / 2);
  return {
    lines: [
      circle(12, 12, 3.7),
      `M15.7 8.3V13.2A${q} ${q} 0 0 0 ${round(12 + r)} 13.2V12A${r} ${r} 0 1 0 ${round(12 + r * 0.52)} ${round(12 + r * 0.854)}`,
    ],
  };
}

export const options = { accent: 'rest', maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mentions', 'email symbol', 'a in a circle', 'tag a friend', 'tag a person', 'handle',
    'user handle', 'social handle', 'email address', 'call someone out', 'notify someone',
    'you were mentioned', 'who tagged me', 'ping someone', 'type a username', 'account name',
    'screen name', 'get their attention', 'tagged posts',
  ],
  tr: [
    'kuyruklu a', 'at', 'a harfi daire içinde', 'at işareti', 'eposta işareti', 'e posta adresi',
    'kullanıcı etiketleme', 'birini etiketle', 'adını an', 'benden bahsedenler',
    'senden söz edildi', 'arkadaşımı etiketle', 'kişi etiketle', 'yorumda adını geçir',
    'bahsetmeler', 'sosyal medya hesabı', 'hesap adı', 'takma ad', 'mail işareti',
    'etiketlendiğim gönderiler', 'beni kim etiketlemiş', 'ona seslen', 'dikkatini çek',
    'posta adresini yaz', 'kullanıcı adını gir', 'birine isimle seslen',
  ],
};
