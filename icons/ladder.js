import { capInset, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Ladder', tr: 'El merdiveni' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['step ladder', 'climb', 'rungs', 'extension ladder'],
    tr: ['dayama merdiven', 'seyyar merdiven', 'boyacı merdiveni'],
  },
};

/** Leans to the right; upright it would be a railway track. */
export function draw(p) {
  const top = round(2.7 + capInset(p));
  const foot = round(21.3 - capInset(p));
  const rungs = [5.7, 9.9, 14.1, 18.3].map((y) => `M7.4 ${y}L16.6 ${y}`).join('');
  return {
    lines: [rotatePath(`M7.4 ${top}L7.4 ${foot}M16.6 ${top}L16.6 ${foot}${rungs}`, 18)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ladder', 'step ladder', 'stepladder', 'climb', 'climb up', 'rungs', 'career ladder',
    'painters ladder', 'reach high places', 'folding ladder', 'extension ladder', 'move up',
    'roof access', 'attic ladder', 'aluminum ladder', 'property ladder', 'cannot reach the shelf',
    'change a light bulb', 'lean it on the wall', 'two poles with steps', 'telescopic ladder',
    'rope ladder', 'bunk bed ladder', 'bad luck to walk under', 'promotion at work',
    'climb to the roof', 'step by step to top', 'loft access',
  ],
  tr: [
    'el merdiveni', 'ayaklı merdiven', 'seyyar merdiven', 'merdiven', 'yukarı tırman',
    'yükseğe çıkmak', 'boyacı merdiveni', 'kariyer basamakları', 'itfaiye merdiveni', 'tırmanma',
    'yükseğe uzanmak', 'dayama merdiven', 'raf üstüne yetişmek', 'alüminyum merdiven',
    'çatıya çıkmak', 'katlanır merdiven', 'ampul değiştirmek', 'boyum yetişmiyor',
    'ampule uzanamıyorum', 'duvara dayayıp çıkılan', 'üst rafa çıkmak', 'iki direk arası basamak',
    'merdiven dayamak', 'süllüm', 'a tipi merdiven', 'teleskopik merdiven', 'ip merdiven',
    'basamaklı alet', 'ranza merdiveni', 'boya badana ustası', 'tavan arasına çıkmak',
    'altından geçmek uğursuzluk', 'terfi etmek',
  ],
};
