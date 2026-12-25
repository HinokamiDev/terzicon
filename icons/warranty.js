import { circle, line, maxRadius, noRadius, star } from '#draw';
import { draw as drawSecurePayment } from './secure-payment.js';

export const about = {
  name: { en: 'Warranty', tr: 'Garanti' },
  hint: { en: 'The product warranty.', tr: 'Ürünün garantisi.' },
  topic: 'Account and security',
  sectors: ['shopping', 'automotive'],
  words: {
    en: ['guarantee', 'badge', 'quality'],
    tr: ['garanti süresi', 'rozet', 'madalya', 'kalite'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 9.2, 7.2)],
    details: [
      line(
        [
          [8.7, 9.4],
          [11.1, 11.8],
          [15.4, 6.9],
        ],
        noRadius(p),
      ),
    ],
    lines: [
      line(
        [
          [7.6, 15.2],
          [7.6, 20.8],
          [12, 18.3],
          [16.4, 20.8],
          [16.4, 15.2],
        ],
        maxRadius(p, 0.8),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  ribbon: {
    name: { en: 'Warranty, ribbon', tr: 'Garanti, kurdele' },
    words: { en: ['warranty ribbon'], tr: ['garanti rozeti'] },
    draw,
  },
  shield: {
    name: { en: 'Warranty, shield', tr: 'Garanti, kalkan' },
    words: { en: ['shield star'], tr: ['yıldızlı kalkan'] },
    draw: (p) => ({
      body: drawSecurePayment(p).body,
      dots: [star(p, 12, 12, 4.9)],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'warranty', 'guarantee', 'badge', 'medal', 'warranty period', 'certified quality',
    'award ribbon', 'extended warranty', 'quality seal', 'covered', 'assurance', 'rosette',
    'breaks within two years', 'free repair if faulty', 'is it still covered', 'we stand behind it',
    'prize ribbon', 'certified product', 'manufacturer promise', 'satisfaction guaranteed',
    'money back promise', 'protection plan', 'how long is it covered', 'first place rosette',
  ],
  tr: [
    'garanti', 'garanti süresi', 'garanti belgesi', 'rozet', 'madalya', 'garantili ürün', 'kalite',
    'kurdeleli rozet', 'garanti kapsamı', 'bozulursa ne olur', 'güvence', 'uzatılmış garanti',
    'kaç yıl garantili', 'kalite onayı', 'bozulunca ücretsiz yapılır mı', 'iki yıl içinde bozuldu',
    'faturam var tamir edilir mi', 'garantim bitti mi', 'arkasındayız', 'birincilik kokartı',
    'kokart', 'ödül nişanı', 'teminat süresi', 'garantiye gönder', 'parasız onarım hakkı',
    'sertifikalı', 'üretici güvencesi', 'içim rahat alayım', 'koşulsuz memnuniyet',
    'sağlam çıkmazsa',
  ],
};
