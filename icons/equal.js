export const about = {
  name: { en: 'Equal', tr: 'Eşittir' },
  topic: 'School and science',
  sectors: ['education', 'finance'],
  words: {
    en: ['equals', 'equal sign', 'equals sign', 'is equal to'],
    tr: ['eşit', 'eşittir işareti', 'eşit işareti', 'sonuç'],
  },
};

export function draw(p) {
  const a = p.roundCaps ? 4 + p.weight / 2 : 4;
  return {
    // As wide as `plus` and `minus`, because they stand in one row.
    lines: [`M${a} 8.4H${24 - a}M${a} 15.6H${24 - a}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'two horizontal lines', 'two parallel lines', 'same as', 'calculator equals', 'get the result',
    'equation', 'equality', 'same value', 'math symbol', 'makes', 'balance both sides',
    'exactly the same', 'equals key', 'comparison operator', 'what does it come to',
    'answer of the sum', 'two bars stacked', 'calculate button', 'two plus two', 'find the total',
    'equivalent', 'no difference', 'matches exactly', 'parity', 'double dash', 'evaluate',
  ],
  tr: [
    'iki yatay çizgi', 'iki paralel çizgi', 'denklem', 'eşitlik', 'aynı değer',
    'hesap makinesi eşittir', 'sonucu göster', 'kaç eder', 'birbirine eşit', 'eşittir tuşu',
    'matematik işareti', 'iki taraf eşit', 'aynısı', 'karşılaştırma işareti', 'işlemin sonucu',
    'alt alta iki çizgi', 'üst üste iki çizgi', 'toplamı bul', 'iki artı iki', 'işlemi bitir',
    'hesapla tuşu', 'sonuca ulaş', 'aynı miktar', 'denk', 'eşit olan', 'iki yatay çubuk',
    'kodda eşitlik', 'eşitliğin iki yanı', 'fark yok', 'hesap sonucu',
  ],
};
