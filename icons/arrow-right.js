import { arrow } from '#draw';

export const about = {
  name: { en: 'Arrow right', tr: 'Sağ ok' },
  label: { en: 'Continue', tr: 'İleri' },
  hint: { en: 'Goes on to the next step or page.', tr: 'Sonraki adıma ya da sayfaya gidiliyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['forward', 'continue', 'go', 'go forward'],
    tr: ['ileri', 'devam et', 'ileri ok', 'i̇leri'],
  },
  aliases: { sfSymbols: ['arrow.right', 'arrow.forward'] },
};

export function draw(p) {
  return {
    lines: [arrow(p, (q) => [24 - q[0], q[1]])],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: ['arrow', 'arrows', 
    'forward', 'continue', 'go', 'proceed', 'next step', 'arrow right long', 'forward arrow',
    'move forward', 'get started', 'advance', 'go ahead', 'read more arrow', 'onward', 'im ready',
    'whats next', 'lets go', 'keep going', 'start now', 'learn more', 'explore', 'go on',
    'on to payment', 'filled it in now what', 'long arrow to right',
  ],
  tr: ['ok', 
    'ileri', 'devam', 'devam et', 'ileri ok', 'ilerle', 'sonraki adım', 'sağa uzun ok', 'git',
    'ileri git', 'kuyruklu sağ ok', 'devam etmek istiyorum', 'şimdi başla', 'adımı geç',
    'detaya git', 'yönlendir', 'hazırım geçelim', 'sonra ne yapacağım', 'bir sonraki aşama',
    'hadi başlayalım', 'ödemeye ilerle', 'keşfet', 'hepsini incele', 'adım adım git',
    'doldurdum devam', 'yola devam', 'daha fazlasını oku', 'uzun çizgili sağ ok',
    'buradan devam edin', 'sıradaki adıma geç', 'incelemeye başla', 'ilerlemek',
  ],
};
