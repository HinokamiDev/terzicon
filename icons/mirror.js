import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Mirror', tr: 'Ayna' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'home'],
  words: {
    en: ['hand mirror', 'virtual try on', 'how does it look on me'],
    tr: ['el aynası', 'sanal deneme', 'üzerimde nasıl durur'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 9, 7)],
    solid: [path(rect(10.2, 16.8, 3.6, 5.4), evenRadius(p, 1.2))],
    details: p.simple ? ['M9.4 10.4L13.4 6.4'] : ['M8.8 9.6L12.2 6.2M11 12L15 8'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'does it suit me', 'try before you buy', 'see it on me', 'try it on', 'see myself',
    'check my face', 'shows your own face', 'round glass with handle', 'fitting room',
    'try on at home', 'selfie view', 'mirror', 'hand mirror', 'vanity mirror', 'reflection',
    'looking glass', 'reflect', 'full length mirror', 'makeup mirror', 'how do i look', 'mirroring',
    'mirror site', 'oval mirror',
  ],
  tr: [
    'bana yakışır mı', 'almadan önce üstümde göreyim', 'yüzüme bakayım', 'kendimi görmek istiyorum',
    'evde dene', 'kamerayla dene', 'deneme kabini', 'saplı yuvarlak cam',
    'insanın kendini gördüğü cam', 'bakınca yüzünü gösteren', 'gözgü', 'yüzümde nasıl görünür',
    'üzerinde gör', 'selfie', 'ayna', 'boy aynası', 'el aynası', 'makyaj aynası', 'kendine bak',
    'yansıma', 'dikiz aynası benzeri', 'salon aynası', 'süs aynası', 'aynalama', 'yansıtma',
    'nasıl görünüyorum', 'oval ayna', 'banyo aynası',
  ],
};
