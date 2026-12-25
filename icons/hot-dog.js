import { rotatePath } from '#draw';

export const about = {
  name: { en: 'Hot dog', tr: 'Sosisli' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['hotdog', 'frankfurter', 'sausage bun'],
    tr: ['hot dog', 'sosisli sandviç', 'sosisli ekmek'],
  },
};

export function draw() {
  const tilt = (d) => rotatePath(d, -45);
  return {
    body: [
      tilt(
        'M8.4 3.4L15.6 3.4C19.8 3.4 22 7 22 12C22 17 19.8 20.6 15.6 20.6L8.4 20.6C4.2 20.6 2 17 2 12C2 7 4.2 3.4 8.4 3.4z',
      ),
    ],
    gap: [tilt('M-4 7.4L28 7.4L28 16.6L-4 16.6z')],
    // The mustard runs the other way round, which cuts it out of the sausage.
    solid: [
      tilt(
        'M1.8 8.8L22.2 8.8A3.2 3.2 0 0 1 22.2 15.2L1.8 15.2A3.2 3.2 0 0 1 1.8 8.8z' +
          'M3 12.9C5 14.2 6.2 13.8 7.6 12.6C8.6 11.8 9 11.8 10 12.6C11.4 13.8 12.6 13.8 14 12.6C15 11.8 15.4 11.8 16.4 12.6C17.8 13.8 19 14.2 21 12.9A0.9 0.9 0 0 0 20.2 11.3C19 12.4 18.4 12.2 17.4 11.4C16 10.2 14.4 10.2 13 11.4C12 12.2 12 12.2 11 11.4C9.6 10.2 8 10.2 6.6 11.4C5.6 12.2 5 12.4 3.8 11.3A0.9 0.9 0 0 0 3 12.9z',
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hotdog', 'sausage in bun', 'frankfurter', 'wiener', 'sausage sandwich', 'hot dog stand',
    'street food', 'snack bar', 'stadium food', 'mustard dog', 'quick bite', 'hot dog',
    'ketchup and mustard', 'ballpark snack', 'grilled sausage', 'long bun', 'cookout', 'food cart',
    'weenie', 'glizzy', 'corn dog', 'bratwurst', 'chili dog', 'new york cart food',
    'zigzag of mustard', 'fourth of july food', 'tailgate', 'relish', 'coney island', 'kids menu',
  ],
  tr: [
    'sosisli', 'hot dog', 'sosisli sandviç', 'sosis ekmek', 'büfe', 'ayaküstü atıştır',
    'hardallı sandviç', 'maç yemeği', 'sosisli arabası', 'uzun ekmek sosis', 'açım bir şey yiyeyim',
    'büfeden sosisli', 'sokak lezzeti', 'fast food', 'ketçaplı hardallı', 'uzun ekmek arası',
    'öğrenci yemeği', 'ızgara sosis', 'hat dog', 'hatdog', 'hotdok', 'sosis', 'stadyum önü yemeği',
    'sinemada yenen', 'seyyar arabada satılan', 'ekmek arası sosis', 'acıktım ayaküstü',
    'turşulu sosisli', 'amerikan yemeği', 'çocuk menüsü sosisli', 'üstünde zikzak hardal',
  ],
};
