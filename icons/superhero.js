import { circle } from '#draw';

export const about = {
  name: { en: 'Superhero', tr: 'Süper kahraman' },
  topic: 'Games and culture',
  sectors: ['books', 'baby'],
  words: { en: ['hero', 'cape', 'superpower'], tr: ['kahraman', 'pelerinli', 'süper güç'] },
};

/** Broad shoulders in front of an open cape; the mark on the chest is just a diamond. */
export function draw(p) {
  return {
    body: ['M8 7.8H16L21.9 18.6C19.8 20.6 17.8 18.8 15.6 19.8H8.4C6.2 18.8 4.2 20.6 2.1 18.6z'],
    solid: [
      circle(12, 4.3, 2.4),
      'M8.4 7.8H15.6C16.6 7.8 17 8.6 16.6 9.4L14.2 14.6L16 22H13.4L12 17.4L10.6 22H8L9.8 14.6L7.4 9.4C7 8.6 7.4 7.8 8.4 7.8z' +
        (p.simple ? '' : 'M12 9.2L10.5 10.8L12 13L13.5 10.8z'),
    ],
    gap: ['M10.2 15L12 14L13.8 15L17 24H7z'],
    selected: { gap: ['M5.6 6H18.4L15.6 14.6L18 24H6L8.4 14.6z'] },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'superhero', 'hero', 'cape', 'superpower', 'rescuer', 'save the day', 'comic book', 'champion',
    'masked hero', 'power user', 'brave', 'good guy', 'caped hero', 'secret identity', 'my hero',
    'superhero costume', 'to the rescue', 'super dad', 'comics', 'someone to rescue me',
    'flying man', 'man with a cloak', 'superman', 'fights bad guys', 'employee of the month',
    'crime fighter', 'letter on his chest', 'kids costume party', 'super mom', 'vigilante',
  ],
  tr: [
    'süper kahraman', 'kahraman', 'pelerinli', 'süper güç', 'kurtarıcı', 'dünyayı kurtar',
    'çizgi roman', 'güçlü karakter', 'maskeli kahraman', 'kurtarmaya gelen', 'süper güçler',
    'kostümlü', 'cesur', 'işin kahramanı', 'pelerin', 'gizli kimlik', 'kahraman kostümü',
    'kahramanım benim', 'süper baba', 'beni kurtaracak biri lazım', 'uçan adam',
    'sırtında örtü olan adam', 'göğsünde harf olan', 'süpermen gibi', 'çizgi film kahramanı',
    'kötülerle savaşan', 'ekibimizin yıldızı', 'ayın çalışanı', 'çocuk kostüm partisi',
    'doğaüstü güçleri olan', 'imdada yetişen',
  ],
};
