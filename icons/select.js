import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Select', tr: 'Seçici' },
  label: { en: 'Select', tr: 'Seç' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['picker', 'chevron selector'], tr: ['seç', 'aç kapa'] },
  aliases: { sfSymbols: ['chevron.up.chevron.down'], lucide: ['chevrons-up-down', 'selector'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [7, 8.6],
          [12, 3.8],
          [17, 8.6],
        ],
        noRadius(p),
      ),
      line(
        [
          [7, 15.4],
          [12, 20.2],
          [17, 15.4],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'picker', 'selector', 'select', 'chevron selector', 'choose', 'combobox', 'select menu',
    'up down chevrons', 'options list', 'dropdown picker', 'choose one', 'sort control',
    'pick from a list', 'please select', 'change this option', 'choose your city', 'pick a year',
    'choose quantity', 'swap option', 'two small arrows stacked', 'change the default',
    'which option', 'sort by', 'opposite arrows',
  ],
  tr: [
    'seçici', 'seç', 'seçim listesi', 'açılır seçim', 'iki yönlü ok', 'aşağı yukarı ok',
    'listeden seç', 'seçenekler', 'birini seç', 'sırala seçici', 'değer seç', 'alt üst ok',
    'açılır kutu', 'değiştirmek için seç', 'şehir seç', 'ilçe seçin', 'listeden bulup işaretle',
    'varsayılanı değiştir', 'sıralamayı değiştir', 'adet seç', 'ülke kodunu seç',
    'birbirine zıt iki uç', 'üst üste iki küçük ok', 'başka seçeneğe geç', 'lütfen seçiniz',
    'hangi seçenek', 'yukarı aşağı değiştir', 'seçeneği değiştir', 'yıl seç',
    'içinden birini belirle',
  ],
};
