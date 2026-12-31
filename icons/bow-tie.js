import { evenRadius, mirrorPath, path, rect } from '#draw';

export const about = {
  name: { en: 'Bow tie', tr: 'Papyon' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['bowtie', 'dickie bow', 'black tie'],
    tr: ['papyon kravat', 'kelebek papyon', 'smokin papyonu'],
  },
};

export function draw(p) {
  const wing = path(
    [
      [2, 4.4, 1.1],
      [11, 9.6, 0],
      [11, 14.4, 0],
      [2, 19.6, 1.1],
    ],
    evenRadius(p, 1.8),
  );
  const knot = (grow) =>
    path(rect(9.6 - grow, 8.6 - grow, 4.8 + 2 * grow, 6.8 + 2 * grow), evenRadius(p, 1.4));
  return {
    body: [wing, mirrorPath(wing)],
    solid: [knot(0)],
    // Filled, the knot needs air around it or the whole tie is one blot.
    selected: { gap: [knot(1.4)] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tuxedo', 'dress code', 'james bond style outfit', 'gala night', 'groom outfit',
    'evening dress code', 'waiter uniform', 'men accessories', 'wedding suit', 'formal event',
    'prom outfit', 'best man', 'elegant dinner', 'black tie event', 'necktie alternative',
    'tuxedo neckwear', 'two triangles and knot', 'formal dress code', 'waiter neckwear',
    'groom accessory', 'worn at the neck', 'gala outfit', 'prom night', 'menswear accessory',
    'fancy dress event',
  ],
  tr: [
    'smokin', 'damatlık', 'davet kıyafeti', 'resmi kıyafet', 'gala gecesi', 'garson kıyafeti',
    'erkek aksesuarı', 'takım elbise aksesuarı', 'mezuniyet balosu', 'sağdıç', 'düğün kıyafeti',
    'şık akşam yemeği', 'kıyafet zorunluluğu', 'kravat yerine', 'sünnet kıyafeti',
    'boyna takılan kelebek', 'damat aksesuarı', 'garsonun boynundaki', 'smokinle takılan',
    'resmi davet kıyafeti', 'gala kıyafeti', 'iki üçgen ortası düğüm', 'boyun aksesuarı erkek',
    'şık giyinmek', 'balo kıyafeti', 'fiyonk gibi kravat', 'erkek giyim mağazası',
  ],
};
