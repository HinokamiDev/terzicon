import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Chair', tr: 'Sandalye' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['seat', 'dining chair', 'furniture'],
    tr: ['iskemle', 'yemek masası sandalyesi', 'oturak', 'mobilya'],
  },
  aliases: { sfSymbols: ['chair'] },
};

export function draw(p) {
  return {
    body: [path(rect(6, 2, 12, 9.4), evenRadius(p, 2))],
    solid: [path(rect(4.4, 13, 15.2, 3.2), evenRadius(p, 1))],
    lines: [
      `M6.4 16V${round(22 - capInset(p))}M17.6 16V${round(22 - capInset(p))}`,
      'M8.6 11.4V13M15.4 11.4V13',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'thing you sit on', 'four legs and a back', 'sit down', 'save me a seat', 'reserve a seat',
    'seating', 'cafe chair', 'kitchen chair', 'how many seats', 'seating plan', 'place to sit',
    'chair hire', 'chair', 'seat', 'sit', 'furniture', 'dining chair', 'stool with back',
    'take a seat', 'wooden chair', 'desk chair', 'waiting area', 'home furniture',
  ],
  tr: [
    'üstüne oturulan', 'dört ayaklı oturak', 'yoruldum oturayım', 'yemek odası',
    'mutfak sandalyesi', 'yer ayır', 'masa ayırt', 'kaç kişilik', 'kafe sandalyesi',
    'düğün sandalyesi', 'kürsü', 'oturma düzeni', 'bir kişilik yer', 'sandalye çek', 'sandalye',
    'iskemle', 'oturacak yer', 'oturma', 'yemek sandalyesi', 'mobilya', 'masa sandalyesi',
    'arkalıklı sandalye', 'oturun', 'bekleme alanı', 'boş yer', 'ahşap sandalye', 'ofis mobilyası',
    'sandalye sayısı',
  ],
};
