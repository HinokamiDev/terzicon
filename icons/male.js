import { circle, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Male', tr: 'Erkek simgesi' },
  topic: 'Account and security',
  sectors: ['fashion', 'health'],
  words: {
    en: ['mars', 'man', 'men', 'gender', 'male symbol'],
    tr: ['bay', 'cinsiyet', 'erkek simgesi'],
  },
};

/** Same ring as the female sign. */
export function draw(p) {
  const half = p.weight / 2;
  const tip = 22 - half;
  const top = 2 + half;
  return {
    body: [circle(9, 15, 7)],
    lines: [
      line(
        [
          [14.6, round(top)],
          [round(tip), round(top)],
          [round(tip), 9.4],
        ],
        noRadius(p),
      ),
      `M13.4 10.6L${round(tip)} ${round(top)}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'male', 'man', 'men', 'gender', 'sex', 'male symbol', 'mars symbol', 'male sign', 'gender male',
    'circle with an arrow', 'for him', 'boy', 'mens section', 'select gender', 'mens health', 'mr',
    'male patient', 'gentleman', 'he', 'guy', 'dude', 'husband', 'for dad', 'gents',
    'mens room sign', 'ring with arrow up right', 'masculine', 'baby boy', 'its a boy', 'menswear',
    'male animal',
  ],
  tr: [
    'erkek', 'bay', 'cinsiyet', 'cinsiyet seç', 'erkek simgesi', 'erkek işareti', 'mars simgesi',
    'oklu daire', 'erkekler için', 'oğlan', 'erkek çocuk', 'erkek reyonu', 'erkek giyim',
    'erkek sağlığı', 'üroloji', 'erkek hasta', 'beyler', 'beyefendi', 'erkek üye', 'adam', 'herif',
    'er kişi', 'kocam için', 'babam için', 'erkekler tuvaleti', 'erkek kuaförü', 'berber salonu',
    'damatlık bölümü', 'daireden çıkan ok', 'sağ üste bakan oklu halka', 'cinsiyeti erkek',
    'erkek bebek', 'oğlum oldu', 'erkek parfümü reyonu', 'eril',
  ],
};
