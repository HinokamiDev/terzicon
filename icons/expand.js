import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Expand', tr: 'Genişlet' },
  topic: 'Search and navigation',
  sectors: ['software'],
  words: {
    en: ['make bigger', 'expanded view', 'two arrows outward', 'stretch'],
    tr: ['boyutunu büyüt', 'dışa bakan oklar', 'aç genişlet'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const b = round(22 - half);
  const a = round(24 - b);
  const inner = p.roundCaps ? 14 : 13.4;
  return {
    lines: [
      line(
        [
          [14, a],
          [b, a],
          [b, 10],
        ],
        noRadius(p),
      ),
      line(
        [
          [10, b],
          [a, b],
          [a, 14],
        ],
        noRadius(p),
      ),
      `M${inner} ${24 - inner}L${round(b - half * 0.4)} ${round(a + half * 0.4)}M${24 - inner} ${inner}L${round(a + half * 0.4)} ${round(b - half * 0.4)}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'open it up', 'make the window bigger', 'diagonal arrows', 'arrows pointing out',
    'bigger please', 'see it larger', 'resize up', 'show more of it', 'enlarge picture',
    'open large view', 'drag corner to enlarge', 'give it more room', 'expand card',
    'pop out bigger', 'too small to read', 'picture is tiny', 'let me see it all',
    'arrows pulling apart', 'arrows going opposite ways', 'blow it up', 'widen', 'maximize',
    'enlarge map', 'enlarge the video', 'view larger image', 'unfold panel',
  ],
  tr: [
    'daha büyük göster', 'çapraz iki ok', 'dışarı bakan iki ok', 'köşelere giden oklar',
    'kartı genişlet', 'görünümü genişlet', 'büyük halini aç', 'küçücük görünüyor',
    'köşesinden çekip büyüt', 'ekranı büyüt', 'alanı genişlet', 'ölçüsünü artır', 'yayılsın',
    'ferah görünsün', 'yazılar çok ufak göremiyorum', 'tamamını göreyim', 'fotoğraf minicik çıktı',
    'iki yana açılan oklar', 'ters yöne giden oklar', 'çekiştirip büyüt', 'ekspand', 'detayları aç',
    'haritayı büyüt', 'videoyu büyüt', 'tabloyu tam göster', 'pencereyi büyüt', 'köşegen oklar',
    'yanlara doğru uzat',
  ],
};
