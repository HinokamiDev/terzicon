export const about = {
  name: { en: 'Minus', tr: 'Eksi' },
  label: { en: 'Decrease', tr: 'Azalt' },
  hint: { en: 'The number goes down by one.', tr: 'Sayı bir azalıyor.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['decrease', 'zoom out'], tr: ['azalt', 'küçült'] },
  aliases: { sfSymbols: ['minus', 'minus.circle'] },
};

export function draw(p) {
  const a = p.roundCaps ? 4 + p.weight / 2 : 4;
  return {
    lines: [`M${a} 12H${24 - a}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'minus', 'decrease', 'subtract', 'reduce', 'zoom out', 'less', 'decrement', 'lower quantity',
    'minus sign', 'horizontal line', 'one less', 'dash', 'too many take one off', 'remove one',
    'bring the number down', 'collapse', 'make it smaller', 'below zero', 'negative', 'fewer',
    'drop by one', 'short flat line', 'step down', 'minus one',
  ],
  tr: [
    'eksi', 'azalt', 'eksi işareti', 'çıkar', 'küçült', 'adet azalt', 'bir eksilt', 'uzaklaştır',
    'yatay çizgi', 'tire işareti', 'daha az', 'miktarı düşür', 'sayıyı azalt', 'bir tane az olsun',
    'fazla girmişim', 'iki değil bir tane', 'sayıyı aşağı çek', 'düşür', 'eksiltme', 'daralt',
    'açılan bölümü daralt', 'sepetten bir tane çıkar', 'sıfırın altı', 'küçük kısa çizgi',
    'haritayı uzaklaştır', 'yazıyı küçült', 'nakıs', 'kişi sayısını azalt', 'bir geri say',
    'bir adet düş',
  ],
};
