import { circle } from '#draw';

export const about = {
  name: { en: 'Contrast', tr: 'Kontrast' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['half circle', 'high contrast', 'switch theme'],
    tr: ['yarısı dolu daire', 'yüksek kontrast', 'tema değiştir', 'açık koyu'],
  },
  aliases: { sfSymbols: ['circle.lefthalf.filled'] },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    dots: ['M12 5.4A6.6 6.6 0 0 1 12 18.6z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'contrast ratio', 'half filled circle', 'black and white circle', 'light and dark',
    'dark mode toggle', 'day night mode', 'appearance', 'increase contrast', 'make text clearer',
    'accessibility view', 'adjust contrast', 'photo contrast', 'colour scheme', 'theme toggle',
    'washed out picture', 'tone difference', 'circle split in two', 'system appearance',
    'display mode',
  ],
  tr: [
    'karşıtlık', 'zıtlık', 'yarım daire dolu', 'siyah beyaz daire', 'yarısı siyah yarısı beyaz',
    'ikiye bölünmüş yuvarlak', 'görünüm modu', 'gece gündüz modu', 'karanlık mod aç kapat',
    'aydınlık karanlık', 'renk karşıtlığını artır', 'yazılar daha net olsun', 'az gören için ayar',
    'erişilebilirlik görünümü', 'ton farkı', 'fotoğraf kontrast ayarı', 'koyu tema', 'açık tema',
    'sistem görünümü', 'siyah beyaz oranı', 'görüntüyü keskinleştir tonlarda', 'soluk görünüyor',
    'renkler belirginleşsin', 'tema seçimi', 'yin yang gibi yarım', 'görünümü değiştir',
  ],
};
