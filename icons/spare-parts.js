import { circle, cog, mapPin, path } from '#draw';

export const about = {
  name: { en: 'Spare parts', tr: 'Yedek parça' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: { en: ['genuine parts', 'nut'], tr: ['parça', 'somun', 'orijinal parça'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [7, 2.8],
          [17, 2.8],
          [22.2, 12],
          [17, 21.2],
          [7, 21.2],
          [1.8, 12],
        ].map((q) => [...q, 0.5]),
        p,
      ),
    ],
    details: [circle(12, 12, 4)],
    holes: [circle(12, 12, 4)],
  };
}

export const options = { maxWeight: 2.5 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  nut: {
    name: { en: 'Spare parts, nut', tr: 'Yedek parça, somun' },
    words: { en: ['hex nut'], tr: ['somun'] },
    draw,
  },
  pin: {
    name: { en: 'Spare parts, pin', tr: 'Yedek parça, iğne' },
    words: { en: ['parts location'], tr: ['parça satış noktası'] },
    draw: (p) => ({
      body: [mapPin(12, 22, 1)],
      dots: [cog(p, 12, 10, 4.9) + circle(12, 10, 1.5)],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'spare parts', 'parts', 'genuine parts', 'nut', 'hex nut', 'bolt', 'machine parts', 'fastener',
    'replacement part', 'components', 'screw', 'original parts', 'need a new piece', 'fix my car',
    'oem part', 'part number', 'six sided metal with hole', 'repair component',
    'hardware store item', 'aftermarket', 'find a compatible part', 'mechanic', 'order a part',
    'something to tighten',
  ],
  tr: [
    'yedek parça', 'parça', 'somun', 'orijinal parça', 'vida', 'cıvata', 'hırdavat',
    'altıgen somun', 'aksam', 'tamir parçası', 'bağlantı elemanı', 'yedeği var mı',
    'bozulan parçayı değiştireceğim', 'montaj parçası', 'kırıldı parçası lazım',
    'arabaya parça arıyorum', 'çıkma parça', 'yan sanayi', 'tamirci', 'sanayiden parça',
    'altı köşeli demir', 'ortası delik altıgen', 'nalbur', 'bijon', 'parça kodu', 'tamirat',
    'vidanın takıldığı şey', 'uyumlu parça bul', 'parçayı nereden alırım', 'servis parçası',
  ],
};
