import { path, rect, rotatePath } from '#draw';

export const about = {
  name: { en: 'Medicine', tr: 'İlaç' },
  topic: 'Health',
  sectors: ['cosmetics', 'health'],
  words: {
    en: ['pill', 'capsule', 'pharmacy', 'vitamin', 'supplement'],
    tr: ['hap', 'kapsül', 'eczane', 'takviye'],
  },
  aliases: { sfSymbols: ['pills', 'pill'] },
};

export function draw(p) {
  return {
    body: [rotatePath(path(rect(7.2, 1.6, 9.6, 20.8, { radius: 4.8 }), p), 45)],
    details: ['M8.4 8.4L15.6 15.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'headache', 'pain relief', 'ran out of my pills', 'thing you swallow', 'two colored capsule',
    'meds', 'remedy', 'side effects', 'how many per day', 'chemist', 'drugstore',
    'refill prescription', 'pill', 'medicine', 'medication', 'capsule', 'drug', 'pharmacy',
    'prescription', 'supplement', 'painkiller', 'dose',
  ],
  tr: [
    'başım ağrıyor', 'ağrım var', 'ilacım bitti', 'nöbetçi eczane', 'günde kaç tane',
    'aç karnına mı', 'yutulan şey', 'iki renkli hap', 'deva', 'şurup', 'ilaç hatırlatıcı',
    'ilaçlarım', 'gıda takviyesi', 'balık yağı', 'yan etkileri', 'ilaç', 'hap', 'kapsül',
    'tablet ilaç', 'eczane', 'reçete', 'vitamin', 'takviye', 'ağrı kesici', 'ilacımı almayı unutma',
    'tedavi', 'antibiyotik', 'sağlık', 'ilaç kullanımı', 'hap saati', 'tablet',
  ],
};
