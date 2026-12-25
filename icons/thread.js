import { evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Thread', tr: 'İplik' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['spool', 'sewing', 'tailor', 'alteration', 'textile'],
    tr: ['makara', 'dikiş', 'terzi', 'tadilat', 'kumaş', 'tekstil'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(4, 2, 16, 4.6), evenRadius(p, 1.2)),
      path(rect(4, 17.4, 16, 4.6), evenRadius(p, 1.2)),
      path(
        [
          [6.4, 6.6, 0],
          [17.6, 6.6, 0],
          [17.6, 17.4, 0],
          [6.4, 17.4, 0],
        ],
        noRadius(p),
      ),
    ],
    details: p.simple ? ['M6.4 13.6L17.6 10.4'] : ['M6.4 11.6L17.6 8.8', 'M6.4 15.4L17.6 12.6'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'thread', 'sewing', 'spool', 'string', 'needle and thread', 'tailor', 'stitch', 'embroidery',
    'yarn', 'mending', 'haberdashery', 'discussion thread', 'button fell off', 'hem my trousers',
    'cotton reel', 'bobbin', 'seamstress', 'dressmaker', 'alterations service', 'sewing machine',
    'sewing kit', 'darn a sock', 'fix a torn seam', 'wound around a spool',
  ],
  tr: [
    'iplik', 'dikiş ipliği', 'makara', 'dikiş', 'dikmek', 'iğne iplik', 'kırmızı ip', 'terzi',
    'tuhafiye', 'nakış', 'söküğümü diktir', 'konu dizisi', 'yorum zinciri', 'kumaş tamiri',
    'düğmem koptu', 'paçam söküldü', 'iplik makarası', 'bobin', 'masura', 'pamuk ipliği',
    'elbiseyi daralttırmak', 'pantolon paçası kısaltma', 'terzi hizmeti', 'overlok',
    'dikiş makinesi', 'dikiş kutusu', 'annemin dikiş sepeti', 'ipe sarılı tahta silindir', 'etamin',
    'tığ işi',
  ],
};
