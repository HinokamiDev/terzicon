export const about = {
  name: { en: 'Section sign', tr: 'Madde işareti (§)' },
  topic: 'Time and documents',
  sectors: ['software', 'education'],
  words: {
    en: ['section', 'section symbol', 'legal section', 'double s', 'clause sign'],
    tr: ['paragraf işareti (§)', 'kanun maddesi', 'bölüm işareti', 'çift s'],
  },
};

export function draw() {
  // Two S curves, one the other upside down. Each ends on the back of the other, so no tip shows.
  return {
    lines: [
      'M16.6 6.2C15.9 4.2 14.3 3.2 12 3.2C9.5 3.2 7.8 4.4 7.8 6.3C7.8 8.1 9.4 8.8 12 9.7C15.6 10.9 17.4 12.1 17.4 14.1C17.4 15.1 16.8 15.8 15.78 16.34',
      'M7.4 17.8C8.1 19.8 9.7 20.8 12 20.8C14.5 20.8 16.2 19.6 16.2 17.7C16.2 15.9 14.6 15.2 12 14.3C8.4 13.1 6.6 11.9 6.6 9.9C6.6 8.9 7.2 8.2 8.22 7.66',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'section sign', 'section mark', 'law paragraph', 'article of law', 'two s letters',
    's on top of s', 'legal reference', 'statute', 'regulation', 'clause number', 'code of law',
    'terms and conditions', 'legal text', 'contract clause', 'law symbol', 'legislation',
    'snake like s symbol', 'curly s in law books', 'legal paragraph symbol', 'silcrow',
    'civil code', 'penal code', 'german paragraph sign', 'constitution article', 'lawyers symbol',
    'subsection', 'legal notice', 'cite the law',
  ],
  tr: [
    'madde işareti', 'kanun', 'yasa maddesi', 'üst üste iki s', 'hukuk simgesi', 'mevzuat',
    'yönetmelik', 'sözleşme maddesi', 'ilgili madde', 'tüzük', 'bent', 'fıkra', 'yasal metin',
    'hukuki dayanak', 'kullanım koşulları', 'iç içe s harfi', 'kanun numarası',
    'paragraf sembolü hukukta', 'avukat yazısındaki işaret', 'birbirine dolanmış iki s',
    'kanundaki yılan gibi işaret', 'tck maddesi', 'anayasa maddesi', 'kvkk metni',
    'almanca paragraf işareti', 'hangi maddeye göre', 'sözleşmenin şu maddesi', 'kanun metinleri',
    'mevzuat sayfası', 'dava dilekçesindeki işaret', 'hüküm',
  ],
};
