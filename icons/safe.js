import { circle, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Safe', tr: 'Kasa' },
  topic: 'Payment',
  sectors: ['finance', 'travel'],
  words: {
    en: ['vault', 'deposit box', 'keep safe', 'strongbox'],
    tr: ['çelik kasa', 'kiralık kasa', 'emanet', 'güvende sakla'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 2.4, 20, 17.2), p)],
    details: p.simple ? [circle(12, 11, 3)] : [circle(11, 11, 3.6), 'M17.8 8.4V13.6'],
    dots: [circle(p.simple ? 12 : 11, 11, 1.1)],
    solid: [path(rect(5, 19, 3.4, 3), noRadius(p)), path(rect(15.6, 19, 3.4, 3), noRadius(p))],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'in room safe', 'hotel safe', 'hide my money', 'lock away valuables', 'thick metal door',
    'dial lock', 'store jewellery', 'your money is safe', 'steel box', 'keep passwords',
    'bank locker', 'secure box', 'vault', 'safe', 'strongbox', 'bank vault', 'safe deposit',
    'secure storage', 'password vault', 'lockbox', 'combination lock safe', 'keep it safe',
    'treasury', 'secrets storage',
  ],
  tr: [
    'paramı saklamak istiyorum', 'altınları koy', 'çalınmasın', 'kalın kapılı dolap',
    'çevirmeli kilit', 'odada kasa var mı', 'otel odası kasası', 'paranız güvende', 'ziynet eşyası',
    'birikimim', 'mücevher sakla', 'şifrelerimi sakla', 'hırsız açamasın', 'banka kasası kirala',
    'kasa', 'çelik kasa', 'banka kasası', 'para kasası', 'kiralık kasa', 'güvenli saklama',
    'şifreli kasa', 'kilitli dolap para', 'değerli eşya kasası', 'gizli bilgiler', 'parola kasası',
    'emanet kasası', 'kasaya koy', 'güvende tut', 'şifre çarkı',
  ],
};
