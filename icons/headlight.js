import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Headlight', tr: 'Far' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['headlamp', 'high beam', 'lights', 'low beam'],
    tr: ['uzun far', 'kısa far', 'farlar', 'sis farı', 'aydınlatma'],
  },
};

export function draw(p) {
  return {
    body: ['M11.6 4H14A8 8 0 0 1 14 20H11.6z'],
    lines: (p.simple ? [6.4, 12, 17.6] : [5.4, 9.8, 14.2, 18.6]).map(
      (y) => `M${round(2 + capInset(p))} ${y}H${round(9.4 - capInset(p))}`,
    ),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'head light', 'front light', 'car lights', 'full beam', 'dipped beam', 'turn on headlights',
    'headlight bulb', 'bulb is out', 'headlight alignment', 'foggy headlight lens',
    'daytime running lights', 'xenon', 'led headlamp', 'fog lamp', 'night driving',
    'light up the road', 'half circle with rays', 'auto headlights', 'flash to pass',
  ],
  tr: [
    'ön far', 'araba farı', 'araç ışığı', 'farı aç', 'far yak', 'gece sürüş ışığı',
    'yolu aydınlatan ışık', 'uzun huzme', 'kısa huzme', 'selektör', 'far ampulü', 'far patladı',
    'bir farım yanmıyor', 'far ayarı', 'far camı sararmış', 'far temizliği', 'xenon far', 'led far',
    'gündüz farı', 'karanlıkta göremiyorum', 'yarım daire ve ışık çizgileri', 'otomatik far',
    'far uyarı lambası', 'ön lamba', 'sisli havada ışık',
  ],
};
