import { capInset, circle, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Wheelchair', tr: 'Tekerlekli sandalye' },
  topic: 'Health',
  sectors: ['travel', 'health'],
  words: {
    en: ['disabled access', 'disabled parking', 'mobility'],
    tr: ['engelli erişimi', 'engelli otoparkı', 'hareket kısıtlılığı'],
  },
  aliases: { sfSymbols: ['figure.roll'] },
};

export function draw(p) {
  return {
    solid: [circle(9, 4, 2.2)],
    lines: [
      line(
        [
          [9, 7.6],
          [9, 14],
          [15.4, 14],
          [18, 19.8],
          [20.8 - capInset(p), 19.8],
        ],
        evenRadius(p, 0.8),
      ),
      'M9 10.4H14.4',
      'M6 12.2A5.6 5.6 0 1 0 14 18.6',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'accessible', 'accessibility', 'handicap access', 'disabled', 'disability', 'step free access',
    'ramp', 'wheelchair access', 'wheelchair ramp', 'accessible room', 'accessible toilet',
    'chair with big wheels', 'cant walk', 'special needs', 'reduced mobility', 'handicapped',
    'barrier free', 'wheelchair rental', 'power chair', 'special assistance',
  ],
  tr: [
    'engelli', 'engelliler için', 'engelli dostu', 'engelli rampası', 'engelli girişi',
    'engelli tuvaleti', 'erişilebilir', 'erişilebilirlik', 'erişilebilir oda', 'tekerlekli iskemle',
    'engelli arabası', 'yürüyemiyorum', 'yürüme güçlüğü', 'tekerlekte oturan insan',
    'büyük tekerlekli koltuk', 'hasta taşıma sandalyesi', 'akülü sandalye', 'basamaksız giriş',
    'rampa var mı', 'bedensel engelli', 'yaşlı annem yürüyemiyor', 'engelli hakları',
    'ortopedik ürünler', 'hasta sandalyesi kirala', 'özel ihtiyaçlar', 'engelsiz yaşam',
  ],
};
