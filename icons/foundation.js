import { circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Foundation', tr: 'Fondöten' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['shade', 'skin tone', 'concealer', 'tint'],
    tr: ['ton', 'cilt tonu', 'kapatıcı', 'renk tonu'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 9.2, 11, 12.8), evenRadius(p, 2.4))],
    // Two shades of it, a dark and a light one.
    solid: [path(rect(4.6, 2, 5.8, 5.6, 0.7), evenRadius(p, 1)), circle(18.6, 11, 3.3)],
    details: ['M3 14.4H12'],
    lines: [circle(18.6, 18.7, round(3.3 - p.weight / 2))],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'foundation', 'liquid foundation', 'concealer', 'skin tone', 'shade', 'complexion',
    'face makeup', 'foundation bottle', 'shade match', 'base makeup', 'bb cream', 'find my shade',
    'even out my skin', 'cover blemishes', 'what is my shade', 'cream for face colour',
    'hide spots', 'matte finish', 'skin tint', 'which colour suits me', 'full coverage',
    'pump bottle makeup', 'undertone', 'flawless skin',
  ],
  tr: [
    'fondöten', 'fondöten şişesi', 'kapatıcı', 'cilt tonu', 'ten rengi', 'renk tonu', 'yüz makyajı',
    'ten makyajı', 'pompalı şişe', 'cildime uygun ton', 'ton seçimi', 'likit fondöten',
    'kusur örtücü', 'bb krem', 'makyaj bazı', 'ten eşitleyici', 'cildim lekeli görünüyor',
    'yüzümdeki lekeler kapansın', 'hangi renk bana uyar', 'yüze sürülen krem renk',
    'ten rengimi bul', 'mat bitiş', 'yüzüm eşit görünsün', 'sivilce izini kapat',
    'cilt rengi şişesi', 'pudra', 'doğal görünüm veren krem', 'koyu tenliler için ton',
    'sürünce cilt gibi duran', 'yüz boyası', 'esmer ten açık ten', 'basmalı şişede makyaj',
  ],
};
