import { capInset, evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Shipping container', tr: 'Konteyner' },
  topic: 'Vans and cargo',
  sectors: ['logistics'],
  words: {
    en: ['container', 'freight', 'sea freight', 'export', 'import'],
    tr: ['yük konteyneri', 'deniz yolu', 'ihracat', 'ithalat', 'gemi yükü'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 9, 20, 12.4), evenRadius(p, 1.2))],
    details: (p.simple ? [8, 12, 16] : [6.4, 10.1, 13.9, 17.6]).map((x) => `M${x} 12.6V17.8`),
    lines: [
      `M12 ${round(2 + capInset(p))}V4.4`,
      line(
        [
          [4.4, 9],
          [12, 4],
          [19.6, 9],
        ],
        evenRadius(p, 0.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cargo container', 'big metal box', 'boxes on a ship', 'ship by sea', 'ocean freight',
    'overseas shipping', 'international trade', 'global logistics', 'port cargo', 'customs cargo',
    'corrugated steel box', 'twenty foot container', 'forty foot container', 'full container load',
    'fcl', 'lcl', 'intermodal', 'haulage', 'freight rates', 'exports and imports',
    'storage container',
  ],
  tr: [
    'konteyner', 'büyük metal kutu', 'gemideki kutular', 'gemiyle gönderim', 'denizden taşıma',
    'deniz taşımacılığı', 'yurt dışından geliyor', 'yurt dışına gönderiyoruz', 'dış ticaret',
    'uluslararası nakliye', 'gümrükteki yük', 'liman yükü', 'tır dorsesi kutusu',
    'oluklu metal sandık', 'çizgili dev kutu', 'yirmilik konteyner', 'kırk ayaklık konteyner',
    'parsiyel yük', 'komple yük', 'ihracat bölümü', 'ithalat takibi', 'yük nerede',
    'lojistik hizmetleri', 'navlun', 'yük taşımacılığı', 'şantiye konteyneri', 'depolama kabini',
  ],
};
