import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Line', tr: 'Düz çizgi' },
  topic: 'School and science',
  sectors: ['software', 'education'],
  words: {
    en: ['straight line', 'line tool', 'diagonal line'],
    tr: ['doğru parçası', 'çizgi aracı', 'çapraz çizgi'],
  },
};

export function draw(p) {
  const a = round(3 + capInset(p) * 0.7);
  return { lines: [`M${a} ${24 - a}L${24 - a} ${a}`] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'draw a line', 'straight stroke', 'line segment', 'diagonal stroke', 'slanted line',
    'connect two points', 'stroke tool', 'pencil line', 'single line', 'basic shape line', 'slash',
    'from point to point', 'geometry line', 'plain stroke', 'divider line', 'ruler line',
    'shortest path', 'cant draw straight', 'forward slash', 'a to b', 'stick shape',
    'line in paint', 'straightedge', 'tilted stroke', 'draw with a ruler', 'one stroke',
    'vector stroke', 'plain diagonal', 'simple stroke',
  ],
  tr: [
    'çizgi çek', 'çizgi çiz', 'dümdüz çizgi', 'eğimli çizgi', 'eğik çizgi', 'iki noktayı birleştir',
    'cetvelle çizilen', 'tek çizgi', 'kalem darbesi', 'çapraz çizgi çek', 'kontur',
    'geometri doğrusu', 'yan yatık çizgi', 'düz hat', 'noktadan noktaya', 'çizgi ekle',
    'taksim işareti', 'dümdüz çiz', 'çubuk gibi', 'hat çek', 'eğri değil düz', 'bir uçtan bir uca',
    'cetvelle çizmek', 'paint çizgi aracı', 'iki noktadan geçen', 'sınır çizmek', 'bölü işareti',
    'elim titriyor düz çizemiyorum', 'tek vuruş',
  ],
};
