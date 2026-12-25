import { evenRadius, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Chocolate', tr: 'Çikolata' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['chocolate bar', 'milk chocolate', 'dark chocolate'],
    tr: ['tablet çikolata', 'sütlü çikolata', 'bitter', 'tatlı'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4, 2, 16, 20), evenRadius(p, 2))],
    details: [
      p.simple ? 'M12 2V12.4' : 'M9.4 2V12.6M14.6 2V12.6',
      'M4 7.3H20',
      line(
        [
          [4, 13],
          [8, 15.6],
          [12, 13],
          [16, 15.6],
          [20, 13],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chocolate', 'chocolate bar', 'candy bar', 'cocoa', 'sweets', 'candy', 'sweet snack',
    'confectionery', 'milk chocolate', 'dark chocolate', 'treat', 'chocolate squares',
    'sweet i break into squares', 'comfort food when sad', 'valentines gift', 'white chocolate',
    'hazelnut bar', 'cacao', 'praline', 'truffle', 'willy wonka', 'brown sweet bar', 'chocolatier',
    'chocolate box gift',
  ],
  tr: [
    'çikolata', 'çikolata barı', 'tablet çikolata', 'kare çikolata', 'sütlü çikolata',
    'bitter çikolata', 'abur cubur', 'tatlı atıştırmalık', 'kakao', 'şekerleme',
    'gofret yanı çikolata', 'hediyelik çikolata', 'canım çikolata istiyor', 'kahverengi tablet',
    'tatlım düştü', 'moralim bozuk çikolata lazım', 'sevgiliye alınan tatlı',
    'folyoya sarılı kare kare', 'kırıp kırıp yenen', 'isteyince kare koparılan', 'çukulata',
    'çukulat', 'çikolat', 'beyaz çikolata', 'fındıklı çikolata', 'sevgililer günü hediyesi',
    'kız isteme çikolatası', 'çikolatacı', 'pralin', 'çikolata kaplama',
  ],
};
