import { circle, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Rotate right', tr: 'Sağa döndür' },
  topic: 'Status and actions',
  sectors: ['software'],
  words: {
    en: ['turn right', 'rotate clockwise', 'spin right', 'clockwise turn'],
    tr: ['sağa çevir', 'saat yönünde döndür', 'sağa dön', 'sağa yatır'],
  },
};

export function draw(p) {
  const r = 7.6;
  const x = round(2 + p.weight / 2 + r);
  const tip = round(17 - tipInset(p));
  return {
    lines: [
      `M${round(x - r * 0.42)} ${round(12.2 + r * 0.908)}A${r} ${r} 0 1 1 ${round(x + r)} 12.2V${round(tip - 0.4)}`,
      line(
        [
          [round(x + r - 3.1), round(tip - 3.1)],
          [round(x + r), tip],
          [round(x + r + 3.1), round(tip - 3.1)],
        ],
        noRadius(p),
      ),
    ],
    solid: [circle(x, 12.2, 1.9)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'turn image right', 'turn it to the right', 'rotate photo right', 'ninety degrees right',
    'circular arrow to the right', 'right turn arrow', 'rotate cw', 'turn page right',
    'rotate the object right', 'spin clockwise', 'arrow around a point', 'quarter turn right',
    'turn picture clockwise', 'rotate the screen', 'my photo is sideways', 'scan came out sideways',
    'curved arrow going right', 'the way clock hands go', 'turn it ninety',
    'fix picture orientation', 'rotate 90', 'deosil', 'tighten the screw direction',
    'twist to the right', 'pdf page is sideways',
  ],
  tr: [
    'resmi sağa çevir', 'görseli sağa döndür', 'fotoğrafı sağa çevir', 'doksan derece sağa',
    'sayfayı sağa döndür', 'saat gibi döndür', 'sağa dönen daire', 'sağa doğru tur',
    'ortası noktalı dönen ok', 'nesneyi sağa döndür', 'çeyrek tur sağa', 'sağa doğru çevir',
    'ekranı döndür', 'sağa yan yatır', 'fotoğraf yan çıkmış', 'resim ters duruyor',
    'telefonla çektim yan yattı', 'pdf yan dönmüş düzelt', 'saatin döndüğü tarafa',
    'sağ tarafa kıvrılan ok', 'tersine değil sağa', 'rotasyon sağa', 'doksan derece çevir',
    'görüntüyü yatay yap', 'vidayı sıkma yönü', 'pusulayı doğuya çevir', 'tarama yan gelmiş',
    'sağa rotate',
  ],
};
