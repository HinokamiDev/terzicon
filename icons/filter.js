import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Filter', tr: 'Filtrele' },
  hint: { en: 'The list gets shorter.', tr: 'Liste daralıyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['filters', 'sliders', 'funnel'],
    tr: ['filtre', 'filtreler', 'tüm filtreler', 'kayıtlı filtre'],
  },
  aliases: { sfSymbols: ['slider.horizontal.3', 'slider.horizontal.2.square'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const a = p.roundCaps ? 2 + half : 2;
  const b = 24 - a;
  const r = 3.3;
  return {
    lines: [
      `M${a} 7H${15.6 - r + half}M${15.6 + r - half} 7H${b}M${a} 17H${8.4 - r + half}M${8.4 + r - half} 17H${b}`,
    ],
    body: [circle(15.6, 7, r), circle(8.4, 17, r)],
    selected: {
      body: [circle(15.6, 7, 4.3), circle(8.4, 17, 4.3)],
    },
  };
}

export const options = { maxWeight: 2.1 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  funnel: {
    name: { en: 'Filter, funnel', tr: 'Filtrele, huni' },
    words: { en: ['funnel'], tr: ['huni'] },
    draw: (p) => ({
      body: [
        path(
          [
            [2.2, 3.2],
            [21.8, 3.2],
            [14.7, 12.2, 0.4],
            [14.7, 18.9, 0.4],
            [9.3, 21.8, 0.4],
            [9.3, 12.2, 0.4],
          ],
          evenRadius(p, 1.7),
        ),
      ],
    }),
  },
  sliders: {
    name: { en: 'Filter, sliders', tr: 'Filtrele, sürgü' },
    words: { en: ['sliders horizontal'], tr: ['süzgeç sürgüsü'] },
    draw,
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'filter', 'filters', 'funnel', 'refine', 'narrow down', 'filtering', 'sort and filter',
    'all filters', 'saved filter', 'sliders', 'refine results', 'sieve', 'apply filters',
    'too many results', 'only show my size', 'under fifty dollars', 'by colour', 'by brand',
    'price range', 'sift', 'strainer', 'set criteria', 'only what i want', 'cut down the list',
    'tune results',
  ],
  tr: [
    'filtrele', 'filtre', 'filtreler', 'süz', 'süzgeç', 'huni', 'daralt sonuçları', 'tüm filtreler',
    'kayıtlı filtre', 'seçenekleri ele', 'sadece istediklerimi göster', 'sırala ve filtrele',
    'ayar kaydırıcıları', 'ayıkla', 'listeyi daralt', 'çok fazla ürün var',
    'sadece kırmızı olanlar', 'bin liranın altı', 'bana uygun olanları göster',
    'bedenime göre göster', 'aralığı belirle', 'gereksizleri çıkar', 'özelliğe göre seç', 'elek',
    'kevgir', 'süzme', 'sonuçları azalt', 'fiyat aralığı seç', 'kriter ekle', 'markaya göre',
    'içinde boğuldum ürünlerin',
  ],
};
