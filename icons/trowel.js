import { evenRadius, path, rect, rotatePath } from '#draw';

export const about = {
  name: { en: 'Trowel', tr: 'Mala' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['masonry trowel', 'plastering', 'bricklayer', 'masonry'],
    tr: ['sıva malası', 'duvarcı', 'sıvacı', 'sıva'],
  },
};

export function draw(p) {
  return {
    body: [
      rotatePath(
        path(
          [
            [4.2, 10.4],
            [19.8, 10.4],
            [12, p.sharp ? 25.8 : 26.8],
          ],
          evenRadius(p, 1),
        ),
        45,
      ),
    ],
    lines: [rotatePath('M12 11L12 6', 45)],
    solid: [rotatePath(path(rect(9.5, -0.2, 5, 7), evenRadius(p, 1.8)), 45)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'plaster', 'cement', 'mortar', 'brick wall', 'spread cement', 'pointing trowel',
    'construction tool', 'mason', 'build a wall', 'lay bricks', 'triangle with a handle', 'tiling',
    'grout', 'concrete work', 'wall repair', 'smooth the wall', 'archaeology', 'crack in the wall',
    'flat pointy tool for cement', 'thing that spreads mortar', 'renovation', 'bricklaying tool',
    'stucco', 'screed', 'dig site tool', 'brickie', 'patch the plaster', 'building contractor',
    'tile setter',
  ],
  tr: [
    'sıva yapmak', 'çimento', 'harç', 'tuğla örmek', 'duvar örmek', 'duvar ustası', 'inşaat aleti',
    'üçgen saplı alet', 'fayans döşeme', 'alçı çekmek', 'beton', 'sıva ustası', 'duvar tamiri',
    'harç sürmek', 'inşaat ustası', 'derz dolgu', 'kaba inşaat', 'arkeoloji kazısı',
    'duvar çatladı', 'harç karıştırılıp sürülen', 'üçgen demirli saplı şey',
    'ustanın harç aldığı alet', 'duvarcı küreği', 'spatula gibi inşaat aleti',
    'badana öncesi duvar düzeltme', 'tuğlacı', 'alçıcı', 'şap atmak', 'mantolama',
    'tadilat hizmeti', 'ev yenileme', 'seramik ustası', 'kalıpçı', 'kazıbilimci aleti',
  ],
};
