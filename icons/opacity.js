import { circle, round } from '#draw';

export const about = {
  name: { en: 'Opacity', tr: 'Saydamlık' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['transparency', 'transparent', 'alpha channel'],
    tr: ['şeffaflık', 'şeffaf', 'opaklık'],
  },
};

// Half a checkerboard inside a circle of radius r: four squares, the outer ones cut off by the arc.
function squares(r) {
  const reach = (n) => round(Math.sqrt(r * r - n * n));
  const [top, right] = [12 - r, 12 + reach(4)];
  return [
    `M12 8V${top}A${r} ${r} 0 0 1 16 ${round(12 - reach(4))}V8z`,
    `M16 8H${right}A${r} ${r} 0 0 1 ${12 + r} 12H16z`,
    'M12 12H16V16H12z',
    `M16 16H${right}A${r} ${r} 0 0 1 16 ${round(12 + reach(4))}z`,
  ];
}

export function draw() {
  return {
    // The squares run into the ring; when the circle is filled they leave a rim.
    body: [circle(12, 12, 10)],
    dots: squares(9.4),
    selected: { dots: squares(7.8) },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'see through', 'translucent', 'checkerboard', 'checkered circle', 'alpha', 'layer opacity',
    'fade out', 'make it transparent', 'transparent background', 'half transparent',
    'change opacity', 'reduce opacity', 'png background', 'remove the fill', 'blend', 'ghosted',
    'fill opacity', 'semi transparent', 'logo has a white box', 'fade the picture behind text',
    'like tinted glass', 'frosted glass', 'watermark', 'grey and white squares',
    'fifty percent visible', 'sheer', 'ghost effect', 'see whats underneath', 'alpha value',
    'glass effect',
  ],
  tr: [
    'saydam', 'yarı saydam', 'yarı şeffaf', 'opaklığı azalt', 'opaklık ayarı', 'damalı daire',
    'dama deseni', 'şeffaf arka plan', 'arkası görünsün', 'içi görünen', 'alfa kanalı',
    'katman opaklığı', 'soluklaştır', 'silikleştir', 'dolgu saydamlığı', 'transparan', 'şeffaf yap',
    'arka planı şeffaf', 'resmin arkası beyaz çıkıyor', 'logonun arkasını yok et',
    'yazı okunmuyor resmi soldur', 'cam gibi olsun', 'tül gibi', 'buzlu cam', 'hayalet gibi',
    'filigran yap', 'opasite', 'gri beyaz kareler', 'satranç tahtası gibi zemin',
    'alttaki katman gözüksün', 'yüzde elli görünür', 'arkasını gösteren', 'fonsuz görsel',
  ],
};
