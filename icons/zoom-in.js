import { round, zoomArm } from '#draw';
import { draw as drawSearch } from './search.js';
import { draw as drawPlus } from './plus.js';

export const about = {
  name: { en: 'Zoom in', tr: 'Yakınlaştır' },
  hint: { en: 'The image gets larger.', tr: 'Görsel büyüyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['magnify'], tr: ['büyüt', 'görseli büyüt', 'yaklaştır'] },
  aliases: { sfSymbols: ['plus.magnifyingglass'] },
};

export function draw(p) {
  const a = drawSearch(p);
  return {
    ...a,
    lines: [
      ...a.lines,
      `M10 ${round(10 - zoomArm(p))}V${round(10 + zoomArm(p))}M${round(10 - zoomArm(p))} 10H${round(10 + zoomArm(p))}`,
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  magnifier: {
    name: { en: 'Zoom in, magnifier', tr: 'Yakınlaştır, büyüteç' },
    words: { en: ['magnifier plus'], tr: ['artılı büyüteç'] },
    draw,
  },
  plus: {
    name: { en: 'Zoom in, plus', tr: 'Yakınlaştır, artı' },
    words: { en: ['plus zoom'], tr: ['büyütme artısı'] },
    draw: drawPlus,
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'zoom in', 'magnify', 'enlarge', 'zoom', 'magnifying glass plus', 'bigger', 'scale up',
    'closer look', 'increase size', 'zoom image', 'see detail', 'zoom plus', 'cant read it',
    'too small to see', 'look at the stitching', 'see the fabric up close', 'make it larger',
    'pinch to zoom', 'get closer', 'blow up picture', 'hover to enlarge', 'lens with plus',
    'close up', 'tiny text',
  ],
  tr: [
    'yakınlaştır', 'büyüt', 'görseli büyüt', 'yaklaştır', 'artılı büyüteç', 'daha yakından bak',
    'resmi büyüt', 'detayını görmek istiyorum', 'küçük görünüyor', 'zoom yap', 'yakından incele',
    'büyütme', 'ayrıntıya bak', 'mercekle büyüt', 'yazılar okunmuyor', 'gözüm seçmiyor',
    'kumaşın dokusunu göreyim', 'daha büyük görmek istiyorum', 'ince detayı göster',
    'fotoğrafa tıkla büyüsün', 'haritayı yaklaştır', 'dikişini göreyim', 'içinde artı olan mercek',
    'gözlüğüm yok', 'irileştir', 'parmakla açarak büyüt', 'yakın plan', 'pertavsızla bak',
    'yüzde yüzden büyük yap', 'ürünü yakından gör',
  ],
};
