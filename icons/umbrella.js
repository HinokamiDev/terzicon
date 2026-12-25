import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Umbrella', tr: 'Şemsiye' },
  topic: 'Weather and nature',
  sectors: ['fashion', 'travel'],
  words: {
    en: ['rain cover', 'keep dry', 'protection from rain'],
    tr: ['yağmurluk', 'yağmurdan korunma', 'kuru tut'],
  },
  aliases: { sfSymbols: ['umbrella'] },
};

export function draw(p) {
  return {
    body: ['M2 13A10 10 0 0 1 22 13z'],
    lines: ['M12 13V19A2.3 2.3 0 0 0 16.6 19', `M12 3.4V${round(2 + capInset(p))}`],
    details: p.simple ? null : ['M8 13C8 8.4 9.6 5 12 3C14.4 5 16 8.4 16 13'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dont want to get wet', 'held over your head', 'beach umbrella', 'sun shade', 'insurance',
    'am i covered', 'water resistant', 'keep away from moisture', 'protect from water',
    'insurance policy', 'folding umbrella', 'protected', 'umbrella', 'parasol', 'rain protection',
    'brolly', 'rainy day', 'shelter', 'cover', 'protection', 'stay dry', 'rain gear', 'coverage',
  ],
  tr: [
    'ıslanmak istemiyorum', 'yağmurda başıma tuttuğum', 'yağmurda açılan şey', 'plajda gölge',
    'plaj şemsiyesi', 'bastonlu şemsiye', 'şemsiyemi unuttum', 'suya dayanıklı', 'ıslatmayın',
    'nemden koru', 'güvence', 'sigortam var mı', 'bütün riskleri kapsar', 'koruma altında',
    'şemsiye', 'yağmur şemsiyesi', 'yağmurluk hava', 'yağmurdan korun', 'güneş şemsiyesi',
    'ıslanmamak', 'yağışlı gün', 'koruma', 'teminat', 'sigorta şemsiyesi', 'şemsiye al',
    'açık şemsiye', 'hava durumu yağışlı', 'yağmura karşı', 'güneşlik',
  ],
};
