import { around, circle, edge, path, round } from '#draw';

export const about = {
  name: { en: 'Settings', tr: 'Ayarlar' },
  hint: { en: 'Personal preferences.', tr: 'Kişisel tercihler.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['preferences', 'gear', 'cog'],
    tr: ['ayar', 'hesap ayarları', 'üyelik ayarları', 'tercihler', 'çark', 'dişli'],
  },
  aliases: { sfSymbols: ['gearshape', 'gear'] },
};

function gear(p) {
  const points = around(8, (angle) =>
    [
      [-0.27, 7.5],
      [-0.17, 10],
      [0.17, 10],
      [0.27, 7.5],
    ].map(([turn, r]) => [
      round(12 + r * Math.cos(angle + turn)),
      round(12 + r * Math.sin(angle + turn)),
      r === 10 ? 0.45 : 0.25,
    ]),
  ).flat();
  return path(points, p);
}

export function draw(p) {
  return {
    body: [gear(p)],
    holes: [circle(12, 12, 3.1)],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  gear: {
    name: { en: 'Settings, gear', tr: 'Ayarlar, dişli' },
    words: { en: ['gear settings'], tr: ['ayar dişlisi'] },
    draw,
  },
  sliders: {
    name: { en: 'Settings, sliders', tr: 'Ayarlar, sürgü' },
    words: { en: ['vertical sliders'], tr: ['ayar sürgüsü'] },
    maxWeight: 1.9,
    draw: (p) => {
      const a = edge(p);
      const b = 24 - a;
      const half = p.weight / 2;
      const r = 3;
      const c = r - half * 0.4;
      return {
        lines: [
          [4.9, 15.2],
          [12, 8],
          [19.1, 14],
        ].map(([x, y]) => `M${x} ${a}V${round(y - c)}M${x} ${round(y + c)}V${b}`),
        body: [circle(4.9, 15.2, r), circle(12, 8, r), circle(19.1, 14, r)],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'settings', 'gear', 'cog', 'preferences', 'options', 'configuration', 'cogwheel', 'setup',
    'account settings', 'customize', 'config', 'manage', 'change how it works', 'control panel',
    'toothed wheel', 'personalize', 'turn off notifications where', 'set it up my way',
    'system options', 'adjust settings', 'user preferences', 'machine part', 'parameters',
    'change language here',
  ],
  tr: [
    'ayarlar', 'çark', 'dişli', 'ayar', 'tercihler', 'seçenekler', 'hesap ayarları', 'yapılandırma',
    'ayar yap', 'kişiselleştir', 'dişli çark', 'uygulama ayarları',
    'bir şeyleri değiştirmek istiyorum', 'yönetim', 'üyelik ayarları',
    'kendime göre ayarlamak istiyorum', 'dili nereden değiştiririm',
    'bildirimleri nereden kapatırım', 'dişleri olan tekerlek', 'makine parçası', 'konfigürasyon',
    'sistem seçenekleri', 'özelleştirme', 'sevdiğim gibi kur', 'kontrol paneli', 'düzenimi kur',
    'nereden ayarlanıyor', 'kullanıcı tercihleri', 'parametreler', 'çarklar', 'ayar menüsü',
  ],
};
