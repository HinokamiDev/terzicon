import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Turning circle', tr: 'Manevra' },
  label: { en: 'Manoeuvrability', tr: 'Manevra' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['agility', 'u turn', 'manoeuvrability'],
    tr: ['dönüş çapı', 'çeviklik', 'geri dönüş', 'u dönüşü'],
  },
  aliases: { sfSymbols: ['arrow.uturn.down'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [6.4, 21.4],
          [6.4, 3.4, { radius: 5.4 }],
          [17.2, 3.4, { radius: 5.4 }],
          [17.2, 15.4],
        ],
        p,
      ),
      line(
        [
          [13.2, 12],
          [17.2, 16],
          [21.2, 12],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'turning circle', 'turning radius', 'u turn', 'agility', 'manoeuvrability', 'maneuverability',
    'tight turn', 'turn around', 'turning ability', 'curved road arrow', 'handling',
    'parking manoeuvre', 'tight parking spot', 'turn in one go', 'went the wrong way',
    'narrow street driving', 'easy to park', 'three point turn', 'nimble', 'how tightly it turns',
    'bendy arrow', 'swing around', 'hairpin', 'city friendly handling',
  ],
  tr: [
    'manevra', 'dönüş çapı', 'u dönüşü', 'geri dönüş kabiliyeti', 'çeviklik', 'dar alanda dönme',
    'dönüş yarıçapı', 'kıvrak', 'park manevrası', 'dönme dairesi', 'kolay dönüş', 'u şeklinde ok',
    'dönebilme', 'dar sokakta dönmek', 'dar yere girer mi', 'üç hamlede dönmek',
    'geri dönmek istiyorum yolda', 'yanlış yola girdim', 'sokakta nasıl dönerim',
    'kıvrılarak dönen ok', 'rahat park edilir mi', 'çark etmek', 'tornistan', 'direksiyon kırma',
    'tek seferde dönmek', 'küçük alanda çevirme', 'kaç metrede döner', 'kıvrılan yol',
    'şehirde kolay kullanım', 'dönemeç',
  ],
};
