import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Building', tr: 'Bina' },
  topic: 'Stores and places',
  sectors: ['core'],
  words: {
    en: ['company', 'office building', 'corporate', 'headquarters', 'apartment', 'real estate'],
    tr: ['şirket', 'ofis', 'kurumsal', 'apartman', 'daire', 'konut', 'emlak', 'genel merkez'],
  },
  aliases: { sfSymbols: ['building.2', 'building'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [4.4, 2],
          [19.6, 2],
          [19.6, 21.4, 0],
          [4.4, 21.4, 0],
        ],
        p,
      ),
    ],
    lines: [`M${p.roundCaps ? 2 + half : 2} ${round(22 - half)}H${p.roundCaps ? 22 - half : 22}`],
    dots: p.simple
      ? [
          [9.3, 7.6],
          [14.7, 7.6],
          [9.3, 12.4],
          [14.7, 12.4],
        ].map(([x, y]) => circle(x, y, 1.2))
      : [
          [9, 7],
          [15, 7],
          [9, 11.4],
          [15, 11.4],
        ].map(([x, y]) => circle(x, y, 1.15)),
    details: ['M12 21V16.4'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: ['about us', 'our company', 
    'where is your office', 'about the company', 'business account', 'invoice to my company',
    'work address', 'flats', 'block of flats', 'apartments for rent', 'high rise', 'condo',
    'tall thing with windows', 'for business', 'building', 'buildings', 'office', 'office building',
    'skyscraper', 'company', 'headquarters', 'real estate', 'property', 'architecture',
    'tower block', 'corporate', 'business center',
  ],
  tr: ['hakkımızda', 'kurumsal bilgiler', 
    'neredesiniz', 'iş yeriniz nerede', 'fatura şirkete kesilsin', 'kurumsal fatura', 'iş adresi',
    'şubelerimiz', 'hakkımızda', 'kurumsal müşteri', 'ev arıyorum', 'kiralık daire', 'satılık ev',
    'site yönetimi', 'blok', 'rezidans', 'camları olan yüksek yapı', 'bina', 'yüksek bina',
    'gökdelen', 'iş merkezi', 'plaza', 'ofis binası', 'şirket', 'kurumsal', 'merkez ofis',
    'apartman', 'emlak', 'gayrimenkul', 'mimari', 'genel merkez', 'firma bilgileri', 'çok katlı',
  ],
};
