import { capInset, evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Text color', tr: 'Metin rengi' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['font color', 'letter color', 'text colour'],
    tr: ['yazı rengi', 'font rengi', 'harf rengi'],
  },
};

export function draw(p) {
  const e = capInset(p) * 0.6;
  return {
    lines: [
      line(
        [
          [round(6 + e), round(15.4 - e)],
          [12, 3],
          [round(18 - e), round(15.4 - e)],
        ],
        evenRadius(p, 0.4),
      ),
      'M8.2 11.2H15.8',
    ],
    solid: [path(rect(2.6, 18, 18.8, 4), evenRadius(p, 1.2))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'change text color', 'color the text', 'letter a with a bar', 'red text', 'colored letters',
    'type color', 'pick a text color', 'text shade', 'black text', 'make the text blue',
    'word color', 'format text color', 'foreground color', 'colored font', 'recolor the title',
    'a with colored bar', 'make text red', 'change letter color', 'colorize words',
    'word processor color', 'formatting toolbar', 'colored text', 'pick text shade', 'underlined a',
  ],
  tr: [
    'yazının rengini değiştir', 'metni renklendir', 'renkli yazı', 'kırmızı yazı',
    'altı renkli a harfi', 'yazıyı mavi yap', 'başlığın rengi', 'renkli harf', 'font renklendirme',
    'yazı siyah olsun', 'metin rengi seç', 'harfleri boya', 'kelimeyi renklendir', 'ön plan rengi',
    'renkli başlık', 'yazı tonu', 'yazıyı kırmızı yap', 'a harfi altında çubuk',
    'harfleri renklendir', 'metni boya', 'word renk düğmesi', 'kelimeyi renklendirmek',
    'yazı biçimlendirme', 'rengini değiştirmek', 'vurgulu yazı', 'paletten yazı rengi',
    'altında renk çubuğu', 'yazıyı renkli yapmak', 'seçili yazının rengi',
  ],
};
