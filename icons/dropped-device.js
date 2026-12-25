import { maxRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Dropped device', tr: 'Düşen cihaz' },
  label: { en: 'Accidental damage', tr: 'Kazaen zarar' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['accidental damage', 'dropped phone', 'drop damage'],
    tr: ['kazaen zarar', 'kaza', 'düşme', 'darbe', 'cihaz hasarı'],
  },
};

export function draw(p) {
  const a = (18 * Math.PI) / 180;
  const c = Math.cos(a);
  const q = Math.sin(a);
  const don = (N) =>
    N.map(([x, y, o]) => [
      round(12 + (x - 12) * c - (y - 10.2) * q),
      round(10.2 + (x - 12) * q + (y - 10.2) * c),
      o,
    ]);
  return {
    body: [path(don(rect(7.2, 3.4, 9, 14.6)), maxRadius(p, 2))],
    lines: [
      `M${p.roundCaps ? 3 : 2} ${22 - p.weight / 2}H${p.roundCaps ? 21 : 22}`,
      p.simple ? 'M17.8 16.4L20.8 14.8' : 'M17.6 15.4L20.2 13.8M17.4 18.4L20.8 17.9',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dropped device', 'accidental damage', 'drop', 'dropped phone', 'broken screen', 'impact',
    'device damage', 'cracked screen', 'drop protection', 'accident cover', 'falling phone',
    'damage insurance', 'smashed my phone', 'slipped out of my hand', 'does warranty cover this',
    'butterfingers', 'broke it by mistake', 'shattered glass', 'fell on the floor',
    'insure my phone', 'repair my screen', 'what if i drop it', 'clumsy accident',
    'damaged by falling',
  ],
  tr: [
    'düşen cihaz', 'kazara hasar', 'düşme', 'darbe', 'cihaz hasarı', 'telefonum düştü',
    'ekran kırıldı', 'kaza', 'kırılma', 'kazaen zarar', 'hasar sigortası', 'elimden kaydı',
    'yere düşen telefon', 'çarpma hasarı', 'camı çatladı', 'merdivenden düşürdüm',
    'ekranı paramparça', 'garanti bunu karşılar mı', 'yanlışlıkla kırdım', 'sakarlık', 'suya düştü',
    'yere çakıldı', 'tamir ettirmem lazım', 'kırılırsa ne olacak', 'kırılmaya karşı teminat',
    'çocuk telefonu attı', 'telefonu kırdım', 'sigortası var mı kırılırsa', 'düşürme sigortası',
    'cihaz yere vurdu',
  ],
};
