import { around, circle, round } from '#draw';

export const about = {
  name: { en: 'Theme switch', tr: 'Tema değiştir' },
  topic: 'Status and actions',
  sectors: ['software'],
  words: {
    en: ['theme toggle', 'appearance', 'light and dark', 'color scheme'],
    tr: ['tema', 'açık koyu tema', 'gece gündüz', 'renk modu'],
  },
};

export function draw(p) {
  const cap = p.roundCaps ? p.weight * 0.325 : 0;
  const [from, to] = [4 + cap, 5.6 - cap * 0.9];
  return {
    body: ['M18.2 16.6A8.3 8.3 0 1 1 7.4 5.8A8.6 8.6 0 0 0 18.2 16.6z'],
    solid: [circle(16.4, 7.6, 2.5)],
    fineLines: around(
      8,
      (a) =>
        `M${round(16.4 + from * Math.cos(a))} ${round(7.6 + from * Math.sin(a))}L${round(16.4 + to * Math.cos(a))} ${round(7.6 + to * Math.sin(a))}`,
    ),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'theme toggle', 'appearance', 'color scheme', 'sun and moon', 'day and night', 'display theme',
    'auto theme', 'theme', 'light or dark', 'change the look', 'match system theme',
    'toggle dark mode', 'screen too bright', 'automatic night mode', 'theme settings',
    'my eyes hurt at night', 'make background black', 'go back to white background',
    'half sun half moon', 'too bright in bed', 'night theme', 'switch to dark', 'dim appearance',
    'turn off dark mode', 'black screen version',
  ],
  tr: [
    'açık koyu tema', 'güneş ve ay', 'görünüm ayarı', 'tema', 'koyu moda geç', 'gündüz gece',
    'ekranı karart', 'gözüm yoruldu', 'renk modu', 'otomatik tema', 'temayı değiştir',
    'açık moda geç', 'ekran çok parlak', 'sistem temasını kullan', 'tema ayarları',
    'gece gündüz geçişi', 'rengi değiştir', 'gece gözüm acıyor', 'ekran gözümü alıyor', 'dark mod',
    'siyah ekran yap', 'beyaz arka plana dön', 'aydınlık mod', 'yarısı güneş yarısı ay',
    'siyah beyaz tema arası geçiş', 'gece lambası gibi ekran', 'koyu görünüm',
    'akşam otomatik kararsın', 'site çok beyaz', 'arka planı siyah yap',
  ],
};
