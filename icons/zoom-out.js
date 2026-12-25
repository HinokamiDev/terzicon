import { round, zoomArm } from '#draw';
import { draw as drawSearch } from './search.js';

export const about = {
  name: { en: 'Zoom out', tr: 'Uzaklaştır' },
  hint: { en: 'The image gets smaller.', tr: 'Görsel küçülüyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: [], tr: ['küçült', 'görseli küçült'] },
  aliases: { sfSymbols: ['minus.magnifyingglass'] },
};

export function draw(p) {
  const a = drawSearch(p);
  return {
    ...a,
    lines: [...a.lines, `M${round(10 - zoomArm(p))} 10H${round(10 + zoomArm(p))}`],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'zoom out', 'shrink', 'reduce', 'magnifying glass minus', 'smaller', 'scale down',
    'decrease size', 'zoom minus', 'see whole image', 'wider view', 'zoom image out', 'reduce size',
    'too close', 'doesnt fit the screen', 'see the bigger picture', 'birds eye view', 'pull back',
    'fit to screen', 'lens with minus', 'back to normal size', 'make it smaller',
    'too big on screen', 'show wider area', 'step back from image',
  ],
  tr: [
    'uzaklaştır', 'küçült', 'görseli küçült', 'eksili büyüteç', 'uzaktan bak', 'resmi küçült',
    'zoom geri al', 'tamamını görmek istiyorum', 'çok büyük oldu', 'küçültme', 'geniş görünüm',
    'ölçeği azalt', 'uzaktan göster', 'yakınlaştırmayı azalt', 'fazla yaklaştım', 'ekrana sığmıyor',
    'bütününü göreyim', 'haritayı uzaklaştır', 'normal boya dön', 'resim taşmış', 'kuş bakışı',
    'geriye çekil', 'içinde eksi olan mercek', 'ufalt', 'daha geniş alanı göster', 'sayfayı ufalt',
    'büyüttüğümü geri al', 'parmakla kısarak küçült', 'uzak plan', 'tümünü sığdır',
  ],
};
