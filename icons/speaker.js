import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Speaker', tr: 'Hoparlör' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['bluetooth speaker', 'sound system', 'loudspeaker box'],
    tr: ['bluetooth hoparlör', 'ses sistemi', 'kolon', 'müzik kutusu'],
  },
  aliases: { sfSymbols: ['hifispeaker'] },
};

export function draw(p) {
  return {
    body: [path(rect(4.6, 2, 14.8, 20), evenRadius(p, 3))],
    details: [circle(12, 14.8, 3.5)],
    dots: [circle(12, 7, 1.6)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'speaker', 'portable speaker', 'wireless speaker', 'smart speaker', 'hifi', 'audio equipment',
    'play music out loud', 'party music', 'box that plays sound', 'speaker cabinet', 'amp',
    'home audio', 'music system', 'deep bass', 'connect phone and listen', 'pa system', 'boombox',
    'audio devices',
  ],
  tr: [
    'hoparlör', 'taşınabilir hoparlör', 'kablosuz hoparlör', 'akıllı hoparlör', 'ses kutusu',
    'stereo', 'ses bombası', 'müzik çalar kutu', 'subwoofer', 'müzik dinlemek', 'soundbar',
    'yüksek sesle çalsın', 'partide müzik', 'evde müzik sistemi', 'hi fi', 'bas sesi güçlü',
    'ses cihazları', 'kutudan ses gelen', 'yuvarlak sürücülü kutu', 'iki daireli kutu',
    'telefonu bağlayıp dinle', 'amfi', 'mekan müziği', 'anons sistemi', 'sesi dışarı ver',
    'müzik ürünleri',
  ],
};
