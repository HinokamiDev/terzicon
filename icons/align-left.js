import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Align left', tr: 'Sola hizala' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['left align', 'paragraph', 'text lines'],
    tr: ['yazıyı sola yasla', 'paragraf', 'metin satırları'],
  },
  aliases: { sfSymbols: ['text.alignleft'] },
};

export function draw(p) {
  return {
    lines: [
      [4.6, 21.4],
      [9.5, 14.6],
      [14.5, 21.4],
      [19.4, 14.6],
    ].map(([y, b]) => `M${round(2.6 + capInset(p))} ${y}H${round(b - capInset(p))}`),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'text align left', 'left justified', 'left aligned', 'flush left', 'ragged right',
    'move text left', 'start from left', 'line up on left', 'lines on left side', 'text layout',
    'text block', 'body text', 'article text', 'paragraph alignment', 'justify left',
    'push to left', 'stick to left margin', 'text alignment', 'my text is crooked',
    'description text',
  ],
  tr: [
    'sola yasla', 'soldan hizalı', 'sol hizalama', 'soldan başlasın', 'yazılar solda dursun',
    'yazıyı sola çek', 'sola dayalı', 'sol kenara yapıştır', 'solu düz sağı girintili',
    'uzun kısa çizgiler solda', 'metin hizalama', 'metin düzeni', 'yazı düzeni', 'sayfa düzeni',
    'paragrafı düzelt', 'yazı kaymış', 'metin bloğu', 'yazılar hizasız duruyor',
    'sol kenar düz olsun', 'soldan yaz', 'satır düzeni', 'normal yazı düzeni', 'açıklama metni',
    'makale metni',
  ],
};
