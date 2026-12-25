import { textLines } from '#draw';

export const about = {
  name: { en: 'Align justify', tr: 'İki yana yasla' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['justify', 'justify text', 'full width text'],
    tr: ['iki yana hizala', 'tam yasla', 'blok metin'],
  },
  aliases: { sfSymbols: ['text.justify'] },
};

export function draw(p) {
  return {
    lines: textLines(p, [
      [4.6, 2.6, 21.4],
      [9.5, 2.6, 21.4],
      [14.5, 2.6, 21.4],
      [19.4, 2.6, 21.4],
    ]),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'justified text', 'justify alignment', 'full justify', 'align both sides', 'even on both edges',
    'lines of equal length', 'book style text', 'newspaper column text', 'four equal lines',
    'block paragraph', 'edge to edge text', 'no ragged edges', 'stretch lines to margins',
    'justify paragraph', 'flush left and right', 'neat text block', 'fully justified',
    'fill the line width',
  ],
  tr: [
    'iki yana yaslı', 'yaslama', 'her iki kenara yasla', 'sağı solu düz', 'iki kenar düz olsun',
    'satırlar eşit uzunlukta', 'kitap gibi dizgi', 'gazete sütunu gibi düzgün', 'dört eşit çizgi',
    'tam hizalama', 'satır sonları aynı yerde bitsin', 'paragrafı yasla', 'blok hizalama',
    'kenardan kenara yazı', 'metni düzgün blok yap', 'iki taraflı hizalama',
    'yazı kutuyu doldursun', 'kelime aralarını açarak hizala', 'sağ ve sol hizalı',
    'ödev gibi düzgün metin', 'yaslı paragraf', 'dikdörtgen gibi metin', 'girinti çıkıntı olmasın',
    'satırlar tam otursun', 'iki yana yay', 'justify hizalama',
  ],
};
