import { circle, ellipse, round } from '#draw';

export const about = {
  name: { en: 'Atom', tr: 'Atom' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['physics', 'science', 'technology', 'nuclear'],
    tr: ['fizik', 'bilim', 'teknoloji', 'nükleer'],
  },
  aliases: { sfSymbols: ['atom'] },
};

export function draw(p) {
  return {
    solid: [circle(12, 12, p.simple ? 2.1 : 1.9)],
    lines: (p.simple ? [45, -45] : [0, 60, -60]).map((a) =>
      ellipse(round(10.2 - p.weight / 2), 3.9, a),
    ),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'nucleus', 'electron', 'electrons', 'molecule', 'particle', 'orbiting rings',
    'rings around a dot', 'smallest piece', 'building block of matter', 'quantum', 'nuclear energy',
    'science class', 'physics lesson', 'scientist', 'scientific research',
    'research and development', 'innovation', 'science category', 'high tech',
  ],
  tr: [
    'çekirdek', 'elektron', 'elektronlar', 'proton', 'molekül', 'parçacık', 'elips yörüngeler',
    'çekirdeğin etrafında dönen halkalar', 'iç içe geçen halkalar', 'en küçük parça',
    'maddenin yapı taşı', 'fen bilgisi', 'fen dersi', 'fizik dersi', 'kuantum', 'nükleer enerji',
    'nükleer santral', 'bilim insanı', 'bilimsel araştırma', 'araştırma geliştirme', 'ar ge',
    'bilim ve teknik', 'yenilikçi teknoloji', 'bilim merkezi', 'bilim kategorisi',
    'bilimsel açıklama',
  ],
};
