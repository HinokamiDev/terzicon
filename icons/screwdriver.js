import { evenRadius, noRadius, path, rect, rotatePath } from '#draw';

export const about = {
  name: { en: 'Screwdriver', tr: 'Tornavida' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['assembly', 'installation', 'screw', 'hand tool'],
    tr: ['montaj', 'kurulum', 'vida', 'el aleti'],
  },
  aliases: { sfSymbols: ['screwdriver'] },
};

export function draw(p) {
  return {
    body: [rotatePath(path(rect(8.6, 0.6, 6.8, 10.6, 1.2), evenRadius(p, 2.4)), 45)],
    lines: [rotatePath('M12 11.2L12 19', 45)],
    solid: [
      rotatePath(
        path(
          [
            [10, 18.4],
            [14, 18.4],
            [13.2, 23.4],
            [10.8, 23.4],
          ],
          noRadius(p),
        ),
        45,
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'loose screw', 'turn a screw', 'take it apart', 'put it together', 'assemble furniture',
    'assembly service', 'handyman', 'diy', 'toolbox', 'fix it yourself', 'tighten a screw',
    'i need it assembled', 'screwdriver', 'screw', 'tighten', 'flathead', 'phillips', 'repair',
    'fix', 'assembly', 'hand tool', 'hardware', 'installation',
  ],
  tr: [
    'vidalamak', 'vida gevşedi', 'sökmek için', 'vidayı çeviren', 'ev tamiratı', 'usta çağır',
    'tamir et', 'evde kendim kurarım', 'kurulum hizmeti', 'montaj ücreti', 'tamirci',
    'dolabı kurdurmak', 'saplı ucu düz alet', 'yapı market', 'parçaları birleştir', 'tornavida',
    'vida sök', 'vida sık', 'yıldız tornavida', 'düz tornavida', 'tamir', 'tamirat', 'montaj',
    'el aleti', 'alet çantası', 'kurulum', 'mobilya kurmak', 'hırdavat', 'kendin yap',
    'teknik servis',
  ],
};
