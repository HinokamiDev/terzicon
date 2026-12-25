import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Compare', tr: 'Karşılaştır' },
  topic: 'Cart and product',
  sectors: ['shopping', 'automotive'],
  words: {
    en: ['comparison', 'scale', 'scales', 'balance', 'versus'],
    tr: ['karşılaştırma', 'terazi', 'kıyasla', 'kıyas'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const inset = p.roundCaps ? 1 : 0;
  const beam = 5 + half * 0.4;
  const pan = (x) =>
    path(
      [
        [x - 4.3, 12.4, 0.3],
        [x + 4.3, 12.4, 0.3],
        [x + 2.7, 18.2],
        [x - 2.7, 18.2],
      ],
      maxRadius(p, 2.2),
    );
  const hangingPan = (x) =>
    path(
      [
        [x, p.roundCaps ? 5 : 4.6, 0.3],
        [x + 4.3, 12.4, 0.3],
        [x + 2.7, 18.2],
        [x - 2.7, 18.2],
        [x - 4.3, 12.4, 0.3],
      ],
      maxRadius(p, 2.2),
    );
  const stand = `M12 ${2 + inset}V${22 - half}M${7 + inset} ${22 - half}H${17 - inset}M${3.4 + inset} ${beam}H${20.6 - inset}`;
  const chains =
    p.simple || p.weight > 1.7
      ? `M6.3 ${beam}V12.6M17.7 ${beam}V12.6`
      : `M6.3 ${beam}L3 12.6M6.3 ${beam}L9.6 12.6M17.7 ${beam}L14.4 12.6M17.7 ${beam}L21 12.6`;
  return {
    body: [pan(6.3), pan(17.7)],
    lines: [stand, chains],
    selected: { body: [hangingPan(6.3), hangingPan(17.7)], lines: [stand] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'compare', 'comparison', 'balance', 'scales', 'compare products', 'side by side', 'versus',
    'compare models', 'which is better', 'see differences', 'weigh options', 'balance scale',
    'cant decide', 'which one should i buy', 'whats the difference', 'pros and cons',
    'justice scales', 'this or that', 'put next to each other', 'two pans hanging',
    'spec comparison', 'torn between two', 'better option', 'stack up against',
  ],
  tr: [
    'karşılaştır', 'karşılaştırma', 'kıyasla', 'kıyaslama', 'terazi', 'hangisi daha iyi',
    'ürünleri karşılaştır', 'yan yana koy', 'farklarını gör', 'kefeli terazi', 'modelleri kıyasla',
    'arasındaki fark', 'denge', 'karşılaştırma listesi', 'iki ürünü tart', 'kararsız kaldım',
    'ikisi arasında kaldım', 'hangisini alsam', 'farkı ne bunların', 'mukayese', 'eski terazi',
    'adalet terazisi', 'artıları eksileri', 'bununla onu ölç', 'özelliklerini yan yana gör',
    'iki model arasında seç', 'tartı kefesi', 'bir ona bir buna bak', 'kantar', 'hangisi avantajlı',
    'seçmeme yardım et',
  ],
};
