import { circle, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Focus', tr: 'Odak' },
  topic: 'Sound and video',
  sectors: ['software', 'electronics'],
  words: {
    en: ['autofocus', 'focus area', 'viewfinder', 'focus mode'],
    tr: ['netleme', 'otomatik netleme', 'odak noktası', 'odaklanma modu'],
  },
};

export function draw(p) {
  const a = round(2 + p.weight / 2);
  const b = round(22 - p.weight / 2);
  return {
    body: [circle(12, 12, 4.4)],
    lines: [
      [
        [a, 7.6],
        [a, a],
        [7.6, a],
      ],
      [
        [16.4, a],
        [b, a],
        [b, 7.6],
      ],
      [
        [b, 16.4],
        [b, b],
        [16.4, b],
      ],
      [
        [7.6, b],
        [a, b],
        [a, 16.4],
      ],
    ].map((corner) => line(corner, evenRadius(p, 3))),
  };
}

export const options = { accent: 'rest', maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'focus', 'focus point', 'camera focus', 'tap to focus', 'circle in a frame',
    'center the subject', 'sharpen the shot', 'blurry picture', 'frame the photo', 'concentrate',
    'distraction free', 'spotlight on this', 'spot metering', 'focus frame', 'capture area',
    'center of attention', 'camera wont focus', 'out of focus', 'deep work', 'do not distract me',
    'square corners with a dot', 'zero in on', 'macro shot', 'study mode', 'lock focus', 'zen mode',
    'make it crisp', 'zoom in on the subject',
  ],
  tr: [
    'odak', 'odakla', 'fotoğraf bulanık çıkıyor', 'netle', 'kameranın odağı',
    'odaklamak için dokun', 'çerçeve içinde daire', 'kadrajı ortala', 'vizör',
    'dikkatimi toplamak istiyorum', 'odak modu', 'dikkat dağıtmayan görünüm', 'merkeze al',
    'odak alanı', 'netlik ayarı', 'flu çıktı', 'net çekmiyor', 'bulanıklığı gider', 'fokus',
    'fokusla', 'köşeli çerçeve ortası yuvarlak', 'nişan al gibi çerçeve', 'kafam dağılıyor',
    'ders çalışırken sessizlik', 'pomodoro modu', 'sadece buna bak', 'konuya yoğunlaş',
    'makro çekim', 'kamera yüzü bulamıyor',
  ],
};
