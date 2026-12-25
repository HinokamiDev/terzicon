import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'External link', tr: 'Dış bağlantı' },
  label: { en: 'Open in new window', tr: 'Yeni pencerede aç' },
  hint: { en: 'A different site opens.', tr: 'Başka bir site açılıyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['open in new window', 'new tab'], tr: ['yeni pencerede aç', 'yeni sekme'] },
  aliases: {
    sfSymbols: ['arrow.up.right.square', 'arrow.up.forward.app', 'arrow.up.forward.square'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const k = 22 - half;
  return {
    lines: [
      line(
        [
          [10.6, 4 + half],
          [2 + half, 4 + half],
          [2 + half, k],
          [20 - half, k],
          [20 - half, 13.4],
        ],
        p,
      ),
      `M11 13L${round(k - half * 0.4)} ${round(2 + half * 1.4)}`,
      line(
        [
          [14.6, 2 + half],
          [k, 2 + half],
          [k, 9.4],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  box: {
    name: { en: 'External link, box', tr: 'Dış bağlantı, kutu' },
    words: { en: ['box with arrow'], tr: ['kutudan çıkan ok'] },
    draw,
  },
  arrow: {
    name: { en: 'External link, arrow', tr: 'Dış bağlantı, ok' },
    words: {
      en: ['diagonal arrow', 'arrow up right', 'north east arrow'],
      tr: ['çapraz ok', 'sağ üste bakan ok', 'köşe oku'],
    },
    draw: (p) => {
      const half = p.weight / 2;
      const k = round(19 - half);
      const a = round(5 + half);
      return {
        lines: [
          `M${round(p.roundCaps ? 5 + half : 5.4)} ${round(p.roundCaps ? 19 - half : 18.6)}L${round(k - half * 0.4)} ${round(a + half * 0.4)}`,
          line(
            [
              [8, a],
              [k, a],
              [k, 16],
            ],
            noRadius(p),
          ),
        ],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'external link', 'open in new tab', 'new window', 'open link', 'visit website', 'outbound link',
    'leaves this site', 'new tab', 'redirect', 'go to site', 'launch', 'square with outward arrow',
    'you are leaving our site', 'opens elsewhere', 'third party page', 'official website',
    'see original source', 'view full site', 'arrow leaving a box', 'pop out',
    'takes me somewhere else', 'partner site', 'open in browser', 'read the source',
  ],
  tr: [
    'dış bağlantı', 'yeni sekmede aç', 'yeni pencerede aç', 'başka siteye git', 'harici link',
    'kutudan çıkan ok', 'siteye git', 'bağlantıyı aç', 'dışarı açılan link', 'yönlendirme linki',
    'sağ üst ok', 'yeni sekme', 'web sitesine git', 'kaynağa git', 'sayfadan ayrılıyorsunuz',
    'başka yere götürüyor', 'üçüncü taraf sayfa', 'resmi sitesini ziyaret et',
    'ayrı pencerede göster', 'orijinal kaynak', 'haberin aslını oku', 'dışarıya açılan kapı',
    'harici sayfa', 'bu sekmeden çıkmadan aç', 'satıcının kendi sitesi', 'bağlı kuruluş sitesi',
    'kareden taşan ok', 'tam sayfada gör', 'tıklayınca başka site',
  ],
};
