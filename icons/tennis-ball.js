import { circle, rotatePath } from '#draw';

export const about = {
  name: { en: 'Tennis ball', tr: 'Tenis topu' },
  topic: 'Games and culture',
  sectors: ['books', 'health'],
  words: {
    en: ['tennis', 'racket sport', 'match ball'],
    tr: ['tenis', 'kort topu', 'raket sporu'],
  },
};

/** One seam that shows twice, tilted so that it does not look like a basketball. */
export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: ['M5 3A11 11 0 0 1 5 21', 'M19 3A11 11 0 0 0 19 21'].map((d) => rotatePath(d, 40)),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tennis ball', 'tennis', 'ball tennis', 'racket sport', 'court', 'tennis match', 'play tennis',
    'racquet', 'yellow ball', 'fuzzy ball', 'serve', 'tennis tournament', 'game set match',
    'ball with curved lines', 'dog ball', 'padel', 'book a tennis court', 'match point',
    'tennis lessons', 'neon green ball', 'hit it with a racket', 'dog loves to fetch it',
    'wimbledon', 'grand slam', 'ace', 'forehand', 'backhand', 'ball boy', 'deuce',
    'ball on walker feet', 'tennis coach',
  ],
  tr: [
    'tenis topu', 'tenis', 'raket sporu', 'padel', 'sarı top', 'kort', 'tenis maçı', 'tenis oyna',
    'tenis kortu', 'keçeli top', 'tüylü top', 'servis atmak', 'tenis turnuvası',
    'kavisli çizgili top', 'tenis dersi', 'köpek topu', 'maç sayısı', 'kort kirala', 'tenis kulübü',
    'raketle vurulan yeşil top', 'fosforlu sarı top', 'köpeğin getirdiği top', 'sıçrayan tüylü top',
    'vimbıldın', 'ace atmak', 'forhend', 'bekhend', 'kort ayırt', 'top toplayıcı',
    'raket ve top seti', 'tenis hocası', 'duvarda tenis', 'sandalye ayağına takılan top',
  ],
};
