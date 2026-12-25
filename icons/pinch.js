import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Pinch', tr: 'İki parmakla yakınlaştır' },
  topic: 'Search and navigation',
  sectors: ['software', 'electronics'],
  words: {
    en: ['pinch to zoom', 'pinch gesture', 'spread fingers'],
    tr: ['parmakla büyüt', 'iki parmak hareketi', 'yakınlaştırma hareketi'],
  },
};

export function draw(p) {
  const near = round(2 + p.weight / 2);
  const far = round(10.6 - p.weight / 2);
  const arm = 3.6;
  return {
    // Thumb and index finger of one hand, and the way they open.
    body: [
      'M12.2 12.6V6.7A2.7 2.7 0 0 1 17.6 6.7V12L19.8 12.8A3.3 3.3 0 0 1 22 15.9V18A4 4 0 0 1 18 22H15.4A5 5 0 0 1 11.6 20.2L9.7 18H6.7A2.7 2.7 0 0 1 6.7 12.6z',
    ],
    lines: [
      `M${near} ${far}L${far} ${near}`,
      line(
        [
          [near, round(far - arm)],
          [near, far],
          [round(near + arm), far],
        ],
        noRadius(p),
      ),
      line(
        [
          [round(far - arm), near],
          [far, near],
          [far, round(near + arm)],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 1.8 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'zoom with two fingers', 'two finger zoom', 'spread to zoom', 'pinch in', 'pinch out',
    'zoom gesture', 'thumb and finger', 'touch zoom', 'enlarge with fingers', 'zoom the map',
    'zoom the photo', 'multi touch', 'open your fingers', 'hand with a double arrow',
    'touch gesture zoom', 'text too small on phone', 'make picture bigger on phone',
    'squeeze the screen', 'two fingers apart', 'trackpad gesture', 'smartphone gesture',
    'shrink with fingers', 'finger and thumb squeeze', 'gesture hint', 'scale with fingers',
    'swipe apart', 'mobile zoom help',
  ],
  tr: [
    'iki parmakla büyüt', 'iki parmakla uzaklaştır', 'parmaklarını aç', 'parmaklarını birleştir',
    'parmakla yakınlaştır', 'haritayı yakınlaştır', 'fotoğrafı büyüt', 'çimdikleme hareketi',
    'baş parmak ve işaret parmağı', 'dokunarak yakınlaştır', 'dokunmatik yakınlaştırma',
    'çoklu dokunma', 'elin yanında çift ok', 'ekranı iki parmakla aç', 'parmak açma hareketi',
    'yazı küçük göremiyorum', 'telefonda resmi büyütmek', 'ekranı çimdikle', 'çimdik',
    'iki parmakla açıp kapatma', 'parmakları açınca büyüyor', 'tablet hareketi',
    'haritayı parmakla büyüt', 'ekrandaki el hareketi', 'pinç', 'zum yapmak',
    'parmak ucuyla küçült', 'dokunmatik hareketler', 'parmaklarla ölçek değiştir',
    'sığdırmak için parmak kapat', 'trekped hareketi',
  ],
};
