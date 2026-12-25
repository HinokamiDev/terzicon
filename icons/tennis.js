import { capInset, circle, ellipse, round } from '#draw';

export const about = {
  name: { en: 'Tennis', tr: 'Tenis' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: { en: ['racket', 'racquet', 'court', 'padel'], tr: ['raket', 'kort', 'tenis topu'] },
  aliases: { sfSymbols: ['tennis.racket'] },
};

export function draw(p) {
  return {
    body: [ellipse(7.9, 6.4, 45, 9.4, 9.4)],
    details: p.simple
      ? ['M5.6 12.4L12.4 5.6']
      : ['M3.6 10.4L10.4 3.6M7.6 14.4L14.4 7.6', 'M5 5L14 14'],
    lines: [`M14.4 14.4L${round(20.9 - capInset(p) * 0.5)} ${round(20.9 - capInset(p) * 0.5)}`],
    solid: [circle(19.4, 5, 2.5)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tennis', 'tennis ball', 'racket', 'racquet', 'tennis court', 'match', 'racket sport', 'serve',
    'tennis lesson', 'sport', 'tennis club', 'book a court', 'wimbledon', 'grand slam', 'forehand',
    'backhand', 'stringed bat', 'hit over the net', 'doubles partner', 'clay court', 'tennis coach',
    'restring my racket', 'tennis camp', 'tennis elbow',
  ],
  tr: [
    'tenis', 'tenis topu', 'raket', 'tenis raketi', 'kort', 'tenis maçı', 'tenis kortu',
    'servis atışı', 'spor', 'tenis dersi', 'raket sporu', 'turnuva', 'sarı top', 'tenis oynamak',
    'kort kiralama', 'rakete', 'raket teli', 'fileli kortta oynanan', 'tenis kursu', 'tenis hocası',
    'tenis kulübü', 'çiftler maçı', 'telli sopayla topa vurmak', 'toprak kort',
    'tenis partneri arıyorum', 'kort rezervasyonu', 'tenis ayakkabısı',
  ],
};
