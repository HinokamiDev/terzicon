import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Pause', tr: 'Durdur' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: { en: ['stop'], tr: ['duraklat', 'beklet'] },
  aliases: { sfSymbols: ['pause'] },
};

export function draw(p) {
  return { body: [path(rect(4, 3, 6, 18, 0.7), p), path(rect(14, 3, 6, 18, 0.7), p)] };
}

export const options = { maxWeight: 2.5 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  bars: {
    name: { en: 'Pause, bars', tr: 'Durdur, çizgi' },
    words: { en: ['two bars'], tr: ['iki çizgi'] },
    draw,
  },
  circle: {
    name: { en: 'Pause, circle', tr: 'Durdur, daire' },
    words: { en: ['pause circle'], tr: ['daire içinde durdur'] },
    draw: () => ({
      body: [circle(12, 12, 10)],
      details: ['M9.9 8.4V15.6M14.1 8.4V15.6'],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pause', 'pause button', 'two bars', 'pause video', 'pause music', 'hold', 'suspend', 'halt',
    'freeze playback', 'pause playback', 'pause slideshow', 'wait a second', 'moving too fast',
    'stop for a moment', 'two vertical lines', 'hold on', 'stop autoplay', 'stop the animation',
    'take a break from video', 'keep this frame', 'stop moving', 'double bar',
    'stop the music briefly', 'carry on later',
  ],
  tr: [
    'durdur', 'duraklat', 'beklet', 'pause tuşu', 'iki dikey çizgi', 'videoyu durdur',
    'müziği durdur', 'ara ver', 'bir saniye dursun', 'oynatmayı durdur', 'geçici durdur',
    'iki çubuk', 'slaytı durdur', 'yayını beklet', 'dursun biraz', 'çok hızlı geçiyor',
    'kaçırdım durdur', 'yanyana iki çubuk', 'kendi kendine dönüyor', 'otomatik geçişi durdur',
    'sonra devam edeceğim', 'ses kesilsin bir an', 'hareketi dondur', 'mola ver', 'iki kısa çizgi',
    'animasyonu durdur', 'şu karede kalsın', 'filmi beklet', 'izlemeye ara', 'döngüyü durdur',
  ],
};
