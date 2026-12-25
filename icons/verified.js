import { line, noRadius } from '#draw';
import { variants as discount } from './discount.js';

export const about = {
  name: { en: 'Verified', tr: 'Doğrulanmış' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['verified seller', 'blue tick', 'official store', 'trusted seller', 'verified badge'],
    tr: ['onaylı satıcı', 'mavi tik', 'resmî satıcı', 'güvenilir satıcı', 'onaylı hesap'],
  },
  aliases: { sfSymbols: ['checkmark.seal'], lucide: ['badge-check', 'rosette-discount-check'] },
};

/** Same scalloped seal as the percent badge, with a check inside. */
export function draw(p) {
  return {
    body: discount.percent.draw(p).body,
    details: [
      line(
        [
          [7.8, 12.3],
          [10.8, 15.3],
          [16.3, 9.1],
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
    'is this seller legit', 'is it real', 'is it fake', 'legit', 'authentic seller',
    'authorized dealer', 'approved seller', 'official account', 'real account', 'verify my account',
    'confirmed identity', 'verified buyer', 'verified purchase', 'genuine', 'genuine product',
    'check badge', 'scalloped badge', 'tick in a badge', 'badge with check', 'seal of trust',
    'trust badge',
  ],
  tr: [
    'gerçek hesap mı', 'sahte mi gerçek mi', 'dolandırıcı mı', 'bu satıcı güvenilir mi',
    'güvenebilir miyim', 'güvenilir mağaza', 'onaylı mağaza', 'yetkili satıcı', 'yetkili bayi',
    'doğrulanmış hesap', 'hesabımı doğrula', 'doğrulama rozeti', 'onay rozeti', 'mavi rozet',
    'tırtıklı rozet', 'dalgalı kenarlı tik', 'rozet içinde tik', 'hakiki', 'orijinal ürün',
    'orijinal mi', 'onaylandı', 'kimliği doğrulandı', 'doğrulanmış alıcı', 'gerçek alıcı yorumu',
    'resmî hesap', 'resmî mağaza',
  ],
};
