import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Height', tr: 'Yükseklik' },
  topic: 'Vans and cargo',
  sectors: ['automotive', 'logistics'],
  words: { en: ['loading height', 'clearance'], tr: ['yükleme yüksekliği', 'dikey ölçü'] },
};

export function draw(p) {
  return {
    lines: [
      'M3.4 3H20.6M3.4 21H20.6',
      'M12 6.6V17.4',
      line(
        [
          [8.4, 10],
          [12, 6.4],
          [15.6, 10],
        ],
        noRadius(p),
      ),
      line(
        [
          [8.4, 14],
          [12, 17.6],
          [15.6, 14],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'height', 'loading height', 'clearance', 'vertical measurement', 'how tall', 'headroom',
    'height limit', 'vertical dimension', 'tallness', 'vehicle height', 'double arrow vertical',
    'sill height', 'does it fit my garage', 'how high is it', 'low bridge', 'floor to ceiling',
    'altitude', 'up and down arrow', 'elevation', 'top to bottom', 'too tall for door',
    'from the ground up', 'stature', 'roof clearance',
  ],
  tr: [
    'yükseklik', 'yükleme yüksekliği', 'dikey ölçü', 'boy', 'kaç santim yüksek', 'tavan yüksekliği',
    'yukarıdan aşağı ölçü', 'araç yüksekliği', 'eşik yüksekliği', 'geçiş yüksekliği',
    'yükseklik sınırı', 'çift uçlu dikey ok', 'irtifa', 'otoparka sığar mı',
    'kapalı otoparka girer mi', 'tavana çarpar mı', 'kapıdan geçer mi', 'kaç metre yüksek',
    'uzunluk değil boyu', 'zeminden ne kadar', 'yukarı aşağı ok', 'iki ucu oklu çizgi', 'rakım',
    'irtifa farkı', 'alçak mı yüksek mi', 'alt geçitten geçer mi', 'yerden tavana', 'boyunu ölç',
    'boyum yeter mi', 'ne kadar uzun yukarı',
  ],
};
