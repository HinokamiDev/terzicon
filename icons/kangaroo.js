import { circle } from '#draw';

export const about = {
  name: { en: 'Kangaroo', tr: 'Kanguru' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: {
    en: ['joey', 'wallaby', 'australia', 'marsupial'],
    tr: ['valabi', 'avustralya', 'keseli hayvan'],
  },
};

/** Upright on long feet, big ears, small arms and a heavy tail to lean on. */
export function draw(p) {
  return {
    body: [
      'M7.8 9C8 11.6 7.8 13.4 8 15.4C8.2 17 9 18.6 10 19.6H8.4C6.8 19.6 5.6 20.4 5.6 22H13.8C14.8 21.4 15.6 20.8 16.2 20C18.6 22 22.4 21.4 22.6 18.8C20.8 18.8 19.4 18 18.6 16.4C18.4 13.4 16.6 11.4 13 9z',
    ],
    // Head and foot are too narrow for an outline.
    solid: [
      'M7.6 5C6.8 3.6 6.8 2.4 7.2 1.4C8.6 1.8 9.4 2.8 9.6 4.2H10.1C10.2 2.8 10.8 1.8 12.2 1.4C12.8 3 12.4 4.8 11.4 6.2C11.4 7.4 12 8.2 13 9L7.8 10C6.4 10.2 4.8 10.2 3.6 9.6C2.4 9 2.4 7.6 3.4 7z' +
        (p.simple ? '' : circle(7.6, 7.2, 0.8)),
      'M5.6 22C5.6 20.4 6.8 19.6 8.4 19.6H16.4C15.6 20.8 14.8 21.4 13.8 22z',
    ],
    lines: ['M8.8 12.6L6 14.8'],
    details: ['M10 19.6C10.2 17 12 15.4 14.4 15.8'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'kangaroo', 'australia', 'marsupial', 'pouch', 'joey', 'jump', 'hop', 'wildlife', 'zoo',
    'aussie animal', 'long tail', 'baby in a pouch', 'boxing kangaroo', 'wallaby', 'jumping animal',
    'down under', 'baby carrier', 'big jump', 'baby in belly pocket', 'sydney', 'hops on back legs',
    'qantas logo', 'big feet animal', 'mother and baby animal', 'outback', 'jumps far', 'roo',
    'short arms big legs',
  ],
  tr: [
    'kanguru', 'avustralya', 'keseli hayvan', 'zıplayan hayvan', 'cebinde yavru', 'yavru taşıyan',
    'uzun kuyruklu', 'sıçramak', 'yaban hayatı', 'hayvanat bahçesi', 'boks yapan hayvan',
    'güçlü bacaklar', 'kanguru yavrusu', 'avustralya hayvanı', 'kesesinde bebeği var', 'ana kucağı',
    'kocaman zıplayan', 'kanguru bebek taşıma', 'karnında cebi olan', 'arka ayaklarıyla zıplayan',
    'sidney gezisi', 'yavrusunu cebinde taşıyan', 'boksör hayvan', 'qantas logosu', 'avustralyalı',
    'büyük kuyruğuna yaslanan', 'kısa kollu uzun bacaklı', 'kangurular', 'uzağa sıçrayan',
    'anne ve yavrusu', 'bebek taşıyıcı', 'kesesi olan',
  ],
};
