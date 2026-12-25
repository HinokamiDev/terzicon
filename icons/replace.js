import { capInset, evenRadius, line, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Replace', tr: 'Yerine koy' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['find and replace', 'substitute', 'change to', 'switch out'],
    tr: ['değiştir', 'bul ve değiştir', 'yenisiyle değiştir', 'başkasını koy'],
  },
};

export function draw(p) {
  // The filled box goes where the empty one stands.
  const tip = round(12 - p.weight * 0.6);
  return {
    body: [path(rect(13.4, 13.4, 8.6, 8.6), evenRadius(p, 1.7))],
    lines: [
      `M${round(12.4 + capInset(p))} 3.6H13.7A4 4 0 0 1 17.7 7.6V${round(tip - 0.6)}`,
      line(
        [
          [14.9, round(tip - 2.8)],
          [17.7, tip],
          [20.5, round(tip - 2.8)],
        ],
        noRadius(p),
      ),
    ],
    solid: [path(rect(2, 2, 8.6, 8.6), evenRadius(p, 1.7))],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'replace', 'replace all', 'replace file', 'replace image', 'swap in a new one',
    'one box replaces another', 'use this instead', 'overwrite', 'update the file',
    'substitute word', 'change this with that', 'put in its place', 'replace text', 'new version',
    'replace component', 'exchange for another', 'wrong picture put another', 'this out that in',
    'one instead of the other', 'fix the typo everywhere', 'ctrl h', 'alternative product',
    'substitute item', 'find me an equivalent', 'renew the part', 'supersede', 'replacement part',
    'change the photo',
  ],
  tr: [
    'yerine koy', 'tümünü değiştir', 'dosyayı değiştir', 'görseli değiştir', 'bunun yerine kullan',
    'üzerine yaz', 'yerine başkasını koy', 'kelimeyi değiştir', 'eskisini yenile', 'yenisini koy',
    'bununla değiştir', 'metni değiştir', 'yeni sürümü koy', 'yerini alsın', 'ikame et',
    'kutudan kutuya ok', 'yanlış resmi koymuşum', 'bunu çıkar onu koy', 'kaybolanın yerine',
    'bozuğu sağlamıyla değiştir', 'yedeğini tak', 'birinin yerine öbürü', 'riplas', 'becayiş',
    'ikame ürün', 'alternatif ürün öner', 'muadil', 'yazım yanlışını hepsinde düzelt',
    'parçayı yenile', 'oyuncu değişikliği',
  ],
};
