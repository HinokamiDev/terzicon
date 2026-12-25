import { capInset, ground, round } from '#draw';

export const about = {
  name: { en: 'Underline', tr: 'Altı çizili' },
  topic: 'Software and work',
  sectors: ['software'],
  words: { en: ['underlined text', 'underline text'], tr: ['altını çiz', 'çizgili yazı'] },
  aliases: { sfSymbols: ['underline'] },
};

export function draw(p) {
  return {
    lines: [
      `M6.2 ${round(2.4 + capInset(p))}V10.4A5.8 5.8 0 0 0 17.8 10.4V${round(2.4 + capInset(p))}`,
      ground(p, 4.4, 19.6, 21.8),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'letter u', 'u button', 'line under text', 'line below word', 'underscore', 'underlined',
    'looks like a link', 'link style', 'mark important words', 'put a line under',
    'text decoration', 'ctrl u', 'emphasise with a line', 'remove underline', 'u with a line',
    'stress a word', 'rule below', 'study highlight', 'clickable text', 'underlining',
  ],
  tr: [
    'altı çizgili', 'altını çizmek istiyorum', 'altı çizili u harfi', 'yazının altına çizgi çek',
    'kelimenin altını çiz', 'alttan çizgili', 'harfin altında çizgi', 'bağlantı gibi yazı',
    'link gibi görünsün', 'önemli yeri çiz', 'ders kitabını çizmek', 'başlığın altını çiz',
    'cetvelle altını çiz', 'alt çizgi', 'metin vurgusu', 'yazı biçimlendirme', 'çizgiyle belirt',
    'burası önemli', 'altına çizik at', 'imlâ hatası çizgisi', 'dikkat edilecek cümle',
    'tıklanabilir yazı', 'alt çizgi ekle', 'çizgiyi kaldır', 'seçili yazının altını çiz',
  ],
};
