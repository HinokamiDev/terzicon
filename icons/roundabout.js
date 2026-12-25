import { around, circle, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Roundabout', tr: 'Dönel kavşak' },
  topic: 'Vehicles',
  sectors: ['automotive', 'travel'],
  words: {
    en: ['traffic circle', 'rotary', 'traffic island'],
    tr: ['göbek', 'dönel ada', 'ada kavşak'],
  },
};

export function draw(p) {
  const r = 7.7;
  const point = (radius, a) => [
    round(12 + radius * Math.cos(a)),
    round(12.6 + radius * Math.sin(a)),
  ];
  const at = (radius, a) => point(radius, a).join(' ');
  // Traffic keeps to the right, so the arrows run against the clock.
  const starts = around(3, (a) => a);
  return {
    solid: [
      circle(12, 12.6, 2.8),
      ...starts.map((a) =>
        path([point(r - 3, a), point(r + 2.9, a), point(r + 0.7, a - 0.62)], noRadius(p)),
      ),
    ],
    lines: starts.map((a) => `M${at(r, a + 0.06)}A${r} ${r} 0 0 1 ${at(r, a + 0.98)}`),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'circular junction', 'give way to the left', 'three arrows in a circle', 'take the second exit',
    'road junction', 'circular intersection', 'driving lesson', 'traffic sign', 'no traffic lights',
    'right of way', 'go around the island', 'driving test', 'road rules', 'mini roundabout',
    'blue sign with arrows', 'missed my exit', 'circle in the road', 'roads meet in a circle',
    'third exit', 'yield to cars inside', 'keep turning around', 'gyratory', 'round junction',
    'flowers in middle of road', 'u turn at the circle', 'circulating traffic',
    'sat nav says take exit',
  ],
  tr: [
    'göbekten dön', 'döner kavşak', 'yuvarlak kavşak', 'ikinci çıkıştan çık', 'göbekte kim geçer',
    'ışıksız kavşak', 'geçiş üstünlüğü', 'kavşak levhası', 'trafik levhası', 'ehliyet sınavı',
    'sürücü kursu', 'daire çizen oklar', 'üç oklu mavi levha', 'göbekten üçüncü çıkış',
    'kavşağa girerken yavaşla', 'adanın etrafından dön', 'göbekte kaza oldu',
    'yanlış çıkıştan çıktım', 'ortasında çiçek olan yol', 'adadan u dönüşü yap', 'trafik adası',
    'saatin tersine dönülen yol', 'navigasyon üçüncü çıkış diyor', 'daire şeklinde yol',
    'akıllı kavşak', 'dönerek geçilen kavşak', 'kavşak düzenlemesi', 'yolların birleştiği daire',
    'içeridekinin önceliği', 'meydandaki göbek', 'dört yol ağzı yuvarlağı',
  ],
};
