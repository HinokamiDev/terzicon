import { draw as drawEye } from './eye.js';

export const about = {
  name: { en: 'Eye off', tr: 'Gizle' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['hide', 'hide password', 'invisible', 'crossed eye', 'not visible', 'hidden'],
    tr: ['şifreyi gizle', 'gösterme', 'görünmez', 'üstü çizili göz', 'gizli'],
  },
  aliases: { sfSymbols: ['eye.slash'] },
};

/** The combination that this drawing stands for. */
export const stands = 'eye off';

export function draw(p) {
  const g = drawEye(p);
  return {
    ...g,
    dots: null,
    solid: g.dots,
    selected: {
      dots: g.dots,
      solid: null,
    },
    gap: ['M1.6 4.4L4.4 1.6L22.4 19.6L19.6 22.4z'],
    lines: [p.roundCaps ? 'M4 4L20 20' : 'M3.4 3.4L20.6 20.6'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'eye slash', 'closed eye', 'eye with line through', 'eye crossed out', 'dont show this',
    'dont show again', 'conceal', 'mask password', 'password hidden', 'keep private', 'private',
    'unlisted', 'not interested', 'hide this item', 'hide balance', 'hide price', 'visibility off',
    'make it invisible', 'nobody should see', 'unpublish', 'cover it up', 'unsee',
  ],
  tr: [
    'kimse görmesin', 'başkası görmesin', 'ekrandan sakla', 'sakla', 'görünmesin', 'göz kapalı',
    'kapalı göz', 'çizgili göz', 'çarpılı göz', 'şifremi yıldızlı göster', 'parolayı gizle',
    'şifre görünmesin', 'yazdığım şifre gözüküyor', 'bunu bir daha gösterme', 'bu ürünü gösterme',
    'ilgilenmiyorum', 'bakiyeyi gizle', 'fiyatı gizle', 'gizli mod', 'gizlilik', 'yayından kaldır',
    'görünürlüğü kapat', 'taslakta tut', 'göremiyorum', 'listeden gizle',
  ],
};
