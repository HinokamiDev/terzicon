import { evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Cassette', tr: 'Kaset' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['cassette tape', 'audio tape', 'tape', 'mixtape'],
    tr: ['teyp kaseti', 'ses kaseti', 'müzik kaseti', 'bant'],
  },
};

export function draw(p) {
  const [y, r] = p.simple ? [10.3, 2.6] : [10.2, 2.8];
  // Two reels in one dark window. As two loose rings above the foot they make a face.
  const reel = (x) =>
    `M${round(x + 1.4)} ${y}A1.4 1.4 0 1 0 ${round(x - 1.4)} ${y}A1.4 1.4 0 1 0 ${round(x + 1.4)} ${y}z`;
  const reels =
    `M7.8 ${round(y - r)}H16.2A${r} ${r} 0 0 1 16.2 ${round(y + r)}H7.8A${r} ${r} 0 0 1 7.8 ${round(y - r)}z` +
    reel(8.2) +
    reel(15.8);
  const foot = (end) => `M6.8 ${end}L7.9 16.4H16.1L17.2 ${end}z`;
  return {
    body: [path(rect(2, 4, 20, 16), evenRadius(p, 2.4))],
    dots: [reels, foot(20)],
    selected: { dots: [reels, foot(20.4)] },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'old music', 'retro music', 'eighties music', 'tape player', 'tape recorder', 'analog sound',
    'music from the past', 'side a side b', 'nostalgia', 'rewind the tape', 'compact cassette',
    'record a tape', 'pencil and tape', 'before cds', 'retro audio', 'boombox tape',
    'album on tape', '80s music', 'two reels', 'rewind with a pencil', 'old school album',
    'tape deck', 'plastic with two holes', '90s nostalgia',
  ],
  tr: [
    'eski müzik', 'nostalji', 'seksenler', 'doksanlar', 'teyp', 'kasetçalar', 'karışık kaset',
    'a yüzü b yüzü', 'kalemle kaset sarmak', 'analog ses', 'kasete çekmek', 'retro müzik',
    'eski şarkılar', 'kaset doldurmak', 'bant kaydı', 'albüm kaseti', 'kalemle sarılan',
    'iki delikli dikdörtgen', 'seksenler doksanlar müziği', 'arabanın eski teybi', 'iki makaralı',
    'karışık doldurmak', 'eski albüm', 'nostaljik müzik', 'ses kaydı bandı', 'müzik setinde çalan',
    'başa sarmak',
  ],
};
