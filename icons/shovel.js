import { evenRadius, path, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Shovel', tr: 'Kürek' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['spade', 'digging', 'garden shovel', 'snow shovel'],
    tr: ['bel', 'bahçe küreği', 'kar küreği', 'inşaat küreği'],
  },
};

export function draw(p) {
  const h = p.weight / 2;
  // Mitered corners reach further out than round ones.
  const wide = p.sharp ? 2.8 : 3.8;
  const top = round((p.sharp ? 2.4 : 1.6) + h);
  return {
    body: [rotatePath('M7 13.4L17 13.4L17 18.4C17 22 14.8 24.6 12 25.8C9.2 24.6 7 22 7 18.4z', 45)],
    lines: [
      rotatePath('M12 7L12 14', 45),
      rotatePath(
        path(
          [
            [12 - wide, top],
            [12 + wide, top],
            [12, 7],
          ],
          evenRadius(p, 0.8),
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
    'dig', 'excavate', 'dig a hole', 'gardening tool', 'scoop dirt', 'earthworks',
    'clear the driveway', 'soil', 'plant a tree', 'groundwork', 'move sand', 'treasure hunt',
    'shovel snow', 'landscaping', 'break ground', 'groundbreaking', 'digger', 'car stuck in snow',
    'bury something', 'dig a trench', 'gardener tools', 'coal shovel', 'construction site tool',
    'metal detecting', 'long handle digging tool', 'sandbox digging', 'dig the garden',
    'excavation service', 'sandy soil work',
  ],
  tr: [
    'kazma küreği', 'çukur kaz', 'toprak kazmak', 'kazı', 'bahçe aleti', 'saplı kürek', 'hafriyat',
    'toprağı kazı', 'fidan dikmek için', 'kum küreği', 'kazma kürek', 'bahçe işi', 'karı temizle',
    'temel atma', 'ağaç dikme', 'hazine arama', 'toprak atmak', 'harç karma',
    'kapının önü kar doldu', 'bostan işi', 'bahçıvan aleti', 'arabam kara saplandı', 'kömür atmak',
    'kum taşıyan saplı alet', 'ucu sivri kazma aleti', 'toprak atma aleti', 'mezar kazmak',
    'hendek açmak', 'gömü bulmak', 'inşaat işçisi', 'şantiye aleti', 'çapa kürek',
    'bahçıvanlık hizmeti', 'kuyu kazma',
  ],
};
