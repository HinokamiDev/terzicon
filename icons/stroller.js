import { circle, line, maxRadius } from '#draw';

export const about = {
  name: { en: 'Stroller', tr: 'Bebek arabası' },
  topic: 'Baby and kids',
  sectors: ['baby'],
  words: { en: ['pram', 'pushchair', 'buggy'], tr: ['puset', 'araç gereç', 'travel sistem'] },
  aliases: { sfSymbols: ['stroller'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      'M3 11.6H18.4C18.4 15.6 15 17.8 10.7 17.8S3 15.6 3 11.6z',
      'M10.4 10V2.4A7.6 7.6 0 0 0 3 10z',
    ],
    lines: [
      line(
        [
          [17, 12.4],
          [18.9, 6],
          [22 - (p.roundCaps ? half : 0), 6],
        ],
        maxRadius(p, 1.6),
      ),
    ],
    solid: [circle(6.6, 20.2, 1.9), circle(14.8, 20.2, 1.9)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'stroller', 'pram', 'pushchair', 'buggy', 'baby carriage', 'travel system', 'baby stroller',
    'pushing a baby', 'folding stroller', 'umbrella stroller', 'perambulator', 'baby gear',
    'tired of carrying baby', 'wheels for the baby', 'walk with baby', 'cabin size buggy',
    'twin stroller', 'double buggy', 'push along baby seat', 'bassinet on wheels',
    'jogging stroller', 'lightweight for travel', 'baby transport', 'folds for the car',
  ],
  tr: [
    'bebek arabası', 'puset', 'çocuk arabası', 'travel sistem', 'bebek gezdirme',
    'tekerlekli bebek arabası', 'araç gereç', 'katlanır puset', 'baston puset',
    'bebeği dışarı çıkarmak', 'bebek arabası modelleri', 'arabalı beşik', 'gezdirme arabası',
    'pusetler', 'kucakta taşımaktan yoruldum', 'bebekle geziye çıkacağım', 'uçağa alınan puset',
    'ikiz arabası', 'bebeği iterek gezdir', 'parkta gezdirme', 'uyuyan bebeği taşı',
    'araba bagajına sığan puset', 'tekerli yatak', 'çocuk iteceği', 'elle itilen', 'körüklü',
    'bebekle yürüyüş', 'ana kucağı', 'hafif seyahat arabası', 'oturaklı tekerlekli',
  ],
};
