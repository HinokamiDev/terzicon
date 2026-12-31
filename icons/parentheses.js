import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Parentheses', tr: 'Parantez' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['round brackets', 'brackets', 'paren', 'curved brackets'],
    tr: ['ayraç', 'yay ayraç', 'yuvarlak parantez', 'parantez işareti'],
  },
};

export function draw(p) {
  const top = round(2.4 + capInset(p));
  const left = round(3.8 + p.weight / 2);
  return {
    lines: [
      `M9 ${top}C${left - 1.2} 7 ${left - 1.2} 17 9 ${round(24 - top)}`,
      `M15 ${top}C${round(25.2 - left)} 7 ${round(25.2 - left)} 17 15 ${round(24 - top)}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'open bracket', 'close bracket', 'left and right bracket', 'text in brackets',
    'group a calculation', 'order of operations', 'function call', 'two curved lines',
    'bracket keys', 'aside in a sentence', 'add brackets', 'side note', 'balance the brackets',
    'punctuation mark', 'expression in brackets', 'two curves facing', 'shift nine zero',
    'math grouping', 'extra info in text', 'opening and closing curves', 'round ones',
    'do this first math', 'programming syntax', 'formula editor', 'smiley mouth character',
  ],
  tr: [
    'parantez aç', 'parantez kapat', 'parantez içi', 'parantez içinde yaz', 'işlem önceliği',
    'iki kavisli çizgi', 'noktalama işareti', 'parantez ekle', 'parantezi unutma', 'ara not',
    'köşeli değil yuvarlak', 'fonksiyon çağrısı', 'aç kapa parantez', 'sağ ve sol parantez',
    'matematikte parantez', 'normal parantez', 'yay gibi iki işaret', 'karşılıklı iki yay',
    'açılıp kapanan işaret', 'içine not yazılan', 'hesapta önce yapılan', 'formül yazmak',
    'sekiz ve dokuzun üstündeki', 'iki yarım ay', 'cümle içi açıklama', 'gülen yüz ağzı',
    'ayraç içi', 'kodda fonksiyon', 'yuvarlak ayraç', 'iki eğri çizgi',
  ],
};
