import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Dining table', tr: 'Masa' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['table', 'desk', 'coffee table', 'dinner table'],
    tr: ['yemek masası', 'çalışma masası', 'sehpa', 'ofis masası'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 5, 20, 5.4), evenRadius(p, 1.6))],
    lines: [`M5 10.4V${round(20.4 - capInset(p))}M19 10.4V${round(20.4 - capInset(p))}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tables', 'kitchen table', 'dining room table', 'writing desk', 'office desk', 'computer desk',
    'study table', 'extendable table', 'round table', 'wooden table', 'side table', 'garden table',
    'meeting table', 'flat top with legs', 'furniture to eat at', 'something to put things on',
    'work surface', 'table for six', 'reserve a table',
  ],
  tr: [
    'masa modelleri', 'mutfak masası', 'yemek odası masası', 'açılır masa', 'yuvarlak masa',
    'dikdörtgen masa', 'ahşap masa', 'bahçe masası', 'ders masası', 'bilgisayar masası',
    'toplantı masası', 'yazı masası', 'orta sehpa', 'dört ayaklı tabla',
    'üstüne bir şey konan mobilya', 'başında yemek yenen', 'etrafında oturulan',
    'üstünde çalışılan mobilya', 'masa ayağı', 'masa ölçüsü', 'altı kişilik', 'masa takımı',
    'masa ayırt', 'boş masa', 'mobilya masa',
  ],
};
