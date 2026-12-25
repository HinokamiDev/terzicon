import { circle, line, noRadius } from '#draw';

export const about = {
  name: { en: 'Language', tr: 'Dil' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['globe', 'country', 'world', 'web', 'locale', 'english', 'turkish'],
    tr: [
      'ülke',
      'dünya',
      'küre',
      'internet',
      'ülke seç',
      'türkçe',
      'ingilizce',
      'deutsch',
      'français',
      'en',
      'tr',
      'ar',
    ],
  },
  aliases: { sfSymbols: ['globe'] },
};

export function draw(p, behindSign) {
  let meridians =
    'M2 12H22M12 2C8.6 4.8 7.4 8.2 7.4 12S8.6 19.2 12 22M12 2C15.4 4.8 16.6 8.2 16.6 12S15.4 19.2 12 22';
  if (p.roundCaps) {
    meridians = p.simple
      ? 'M3 12H21M12 3C9 5.8 8.2 8.8 8.2 12S9 18.2 12 21C15 18.2 15.8 15.2 15.8 12S15 5.8 12 3'
      : 'M3 12H21M12 3.2C8.7 5.6 7.6 8.6 7.6 12S8.7 18.4 12 20.8C15.3 18.4 16.4 15.4 16.4 12S15.3 5.6 12 3.2';
  }
  if (behindSign) {
    // The sign opens the lower right quarter, so the globe shows a line of latitude above it.
    const latitude = 'M2.7 8.2H21.3';
    const from = (pole) =>
      `M12 ${pole}C8.8 5.2 7.6 8.6 7.6 12S8.8 18.8 12 21.4M12 ${pole}C14.4 4.6 15.8 7 16.3 9.6`;
    return {
      body: [circle(12, 12, 10)],
      details: [latitude + from(2.6)],
      cutouts: ['M0 8.2H24' + from(0.6)],
    };
  }
  return {
    body: [circle(12, 12, 10)],
    details: [meridians],
    cutouts: [meridians, 'M0 12H24M12 2.9V0M12 21.1V24'],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  globe: {
    name: { en: 'Language, globe', tr: 'Dil, küre' },
    words: { en: ['language globe'], tr: ['dil küresi'] },
    draw,
  },
  letters: {
    accent: 'lines 4 5',
    name: { en: 'Language, letters', tr: 'Dil, harf' },
    words: { en: ['translate'], tr: ['çeviri', 'çevir', 'tercüme'] },
    maxWeight: 1.9,
    draw: (p) => ({
      lines: [
        'M2.6 5.6H13.2M7.9 2.6V5.6',
        'M11 5.6C10.2 9.8 7.2 13.4 3 15.4',
        'M4.8 8.4C6 11 8 12.8 10.2 13.8',
        line(
          [
            [12.8, 21.2],
            [17.2, 11.6],
            [21.6, 21.2],
          ],
          noRadius(p),
        ),
        'M14.4 18.2H20',
      ],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'language', 'change language', 'globe', 'world', 'select country', 'region', 'locale',
    'translate', 'international', 'earth', 'website language', 'global', 'i dont understand this',
    'read in my language', 'switch to english', 'speak another language', 'planet',
    'foreign visitors', 'choose your country', 'multilingual', 'round earth with lines',
    'other languages', 'worldwide site', 'not my language',
  ],
  tr: [
    'dil', 'dil seçimi', 'dil değiştir', 'küre', 'dünya', 'ülke seç', 'bölge', 'yabancı dil',
    'ingilizce sayfa', 'türkçe yap', 'çizgili yuvarlak', 'yerküre', 'ülke ve dil', 'internet',
    'dünya küresi', 'uluslararası', 'anlamıyorum bu sayfayı', 'ingilizceye çevir',
    'kendi dilimde oku', 'lisan', 'turist için sayfa', 'almanca var mı', 'başka ülkedeyim',
    'arapça sayfa', 'tercüme et', 'yer yuvarlağı', 'yurt dışı sitesi', 'çeviri',
    'enlem boylam çizgili top', 'ülkemi değiştir', 'hangi lisanlar var', 'yabancıyım',
  ],
};
