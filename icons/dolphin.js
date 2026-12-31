import { circle } from '#draw';

export const about = {
  name: { en: 'Dolphin', tr: 'Yunus' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: {
    en: ['porpoise', 'bottlenose', 'marine mammal'],
    tr: ['yunus balığı', 'afalina', 'deniz memelisi'],
  },
};

/** Mid leap: beak, one hooked fin and a flat tail. */
export function draw() {
  return {
    body: [
      'M2 14.6C2.4 13.4 3.6 13 4.6 12C5.4 8 8.4 5.2 12.2 4.8C17.6 4.4 21.4 8.8 20.6 15.6L17.8 15.8C17.4 13.4 15.6 12.4 13.2 12.6C10.4 12.8 9 14.8 6.8 15.4C5 15.8 3 15.6 2 14.6z',
    ],
    solid: [
      'M11.4 5C12 3 13.8 1.8 16.6 1.8C15.8 3.4 16 5 17 6.6z',
      'M20.6 15.2C22 16.6 22.6 18.4 22.2 20.4C20.8 19.6 19.4 19.6 18.2 20.2C17 21.4 15.6 22 13.8 21.8C14 19 15.4 16.8 17.8 15.4z',
      'M10 13C11.6 14.2 11.8 17 10.2 19.4C8.8 18.4 8 16.8 7.8 14.8z',
    ],
    dots: [circle(8.4, 10.8, 1.1)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dolphin', 'porpoise', 'flipper', 'marine mammal', 'jumping dolphin', 'dolphin show',
    'smart sea animal', 'swim with dolphins', 'bottlenose', 'leaping out of the water',
    'friendly sea animal', 'dolphin watching', 'boat trip dolphins', 'echolocation', 'sea park',
    'playful swimmer', 'pod of dolphins', 'dolphin tour', 'smiling sea animal',
    'clicks and whistles', 'jumps through hoops', 'sea world', 'grey smooth skin',
    'long nosed sea mammal', 'saves drowning people', 'intelligent ocean animal',
    'leaps beside boats', 'arched back jump',
  ],
  tr: [
    'yunus', 'yunus balığı', 'deniz memelisi', 'zıplayan balık', 'mavi yunus',
    'akıllı deniz hayvanı', 'yunus gösterisi', 'tekne turunda yunus', 'sırt yüzgeci',
    'yunuslarla yüzmek', 'afalina', 'sudan sıçrayan', 'yunus sürüsü', 'sevimli deniz hayvanı',
    'boğazda yunus', 'teknenin yanında yüzen', 'yunus parkı', 'denizde zıplayan',
    'gülen yüzlü deniz canlısı', 'uzun burunlu deniz memelisi', 'insanla dost deniz hayvanı',
    'denizden atlayan', 'flipper filmi', 'top çeviren deniz hayvanı', 'yunuslar',
    'gri parlak derili', 'ses dalgasıyla konuşan', 'kavisli sırtı olan', 'su parkı gösterisi',
    'denizde boğulanı kurtaran', 'mavi yolculukta görülen', 'karadeniz yunusu',
  ],
};
