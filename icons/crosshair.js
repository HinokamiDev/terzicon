import { capInset, circle, edge } from '#draw';

export const about = {
  name: { en: 'Crosshair', tr: 'Nişangâh' },
  topic: 'Search and navigation',
  sectors: ['software'],
  words: {
    en: ['reticle', 'crosshairs', 'gun sight', 'scope'],
    tr: ['nişan al', 'artı hedef', 'dürbün nişanı', 'hedef noktası'],
  },
};

export function draw(p) {
  const a = edge(p);
  const b = 24 - a;
  const c = 9.4 - capInset(p);
  const d = 24 - c;
  return {
    lines: [
      circle(12, 12, 8 - p.weight / 2),
      `M12 ${a}V${c}M12 ${d}V${b}M${a} 12H${c}M${d} 12H${b}`,
    ],
    selected: {
      body: [circle(12, 12, 10)],
      lines: [],
      details: ['M12 0V8.4M12 15.6V24M0 12H8.4M15.6 12H24'],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'crosshair', 'sniper', 'precision', 'pick a point', 'select spot', 'sight', 'line up the shot',
    'cross in a circle', 'shooting game', 'center on a point', 'exact position', 'lock on target',
    'aiming cursor', 'inspect element', 'pinpoint', 'aim at a point', 'aim down sights', 'fps game',
    'first person shooter', 'shooting range', 'circle with four lines', 'center of the map',
    'bullseye scope', 'target reticle', 'headshot', 'calibrate the center', 'find element on page',
    'laser sight',
  ],
  tr: [
    'nişangah', 'keskin nişancı', 'daire içinde artı', 'noktayı işaretle', 'isabetli', 'imleç artı',
    'atış', 'nişan alma', 'tüfek dürbünü', 'tam ortala', 'nokta seç', 'hedefe kilitlen',
    'ateş etme oyunu', 'öğeyi seç', 'hassas seçim', 'tam yerini göster', 'tam şurayı göster',
    'ekrandan yer seç', 'fps oyunu', 'silahın ucundaki artı', 'dört çizgili yuvarlak',
    'dürbünden bakınca görünen', 'gez göz arpacık', 'nişancılık', 'avcılık', 'haritada merkez',
    'merkezi bul', 'lazer hizalama', 'kroshair', 'kros heyır', 'sıfırlama ayarı', 'poligon',
  ],
};
