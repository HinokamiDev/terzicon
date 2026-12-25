import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Collapse', tr: 'Daralt' },
  topic: 'Search and navigation',
  sectors: ['software'],
  words: {
    en: ['make smaller', 'collapse view', 'two arrows inward', 'shrink view'],
    tr: ['küçült pencere', 'içeri dönük oklar', 'alanı daralt', 'toparla'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const c = round(13 + half);
  const far = round(p.roundCaps ? 21.7 - half : 21.4);
  const arm = p.roundCaps ? 21 - half : 21;
  return {
    lines: [
      line(
        [
          [c, 24 - arm],
          [c, 24 - c],
          [arm, 24 - c],
        ],
        noRadius(p),
      ),
      line(
        [
          [24 - arm, c],
          [24 - c, c],
          [24 - c, arm],
        ],
        noRadius(p),
      ),
      `M${far} ${round(24 - far)}L${round(c + half * 0.4)} ${round(24 - c - half * 0.4)}M${round(24 - far)} ${far}L${round(24 - c - half * 0.4)} ${round(c + half * 0.4)}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shrink window', 'arrows pointing in', 'smaller view', 'back to small size', 'close large view',
    'diagonal arrows inward', 'squeeze together', 'resize down', 'takes too much space',
    'compact view', 'shrink picture', 'shrink card', 'bring the corners in',
    'make the window smaller', 'fold back to small', 'too big on screen', 'make this tiny',
    'shrink the video', 'arrows facing each other', 'hide the details', 'collapse the panel',
    'shrink the map', 'go back to normal size', 'condense', 'scale it down', 'close expanded card',
  ],
  tr: [
    'daha küçük göster', 'içeri bakan iki ok', 'ortaya gelen oklar', 'kartı daralt',
    'görünümü daralt', 'küçük haline dön', 'çok yer kaplıyor', 'köşeleri içeri al', 'büzüştür',
    'sıkıştır', 'toplu görünüm', 'az yer kaplasın', 'büyük görünümü kapat', 'ufak görünüm',
    'ekranı kapladı küçültsene', 'ufalt', 'penceremi eski boyuna getir', 'detayları gizle',
    'videoyu küçült', 'haritayı ufalt', 'içe katla', 'oklar birbirine bakıyor',
    'köşeden köşeye içe ok', 'dar görünüme geç', 'paneli büzüştür', 'minik hale getir',
    'sohbeti küçült', 'büyüttüğümü geri küçült',
  ],
};
