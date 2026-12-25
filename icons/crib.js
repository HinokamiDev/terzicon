import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Crib', tr: 'Beşik' },
  topic: 'Baby and kids',
  sectors: ['baby', 'travel'],
  words: {
    en: ['cot', 'baby bed', 'nursery'],
    tr: ['bebek yatağı', 'park yatak', 'parmaklıklı yatak'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M${round(2 + p.weight / 2)} ${round(3 + capInset(p))}V${round(21 - capInset(p))}M${round(22 - p.weight / 2)} ${round(3 + capInset(p))}V${round(21 - capInset(p))}`,
      'M3 8H21M3 17H21',
      (p.simple ? [9, 15] : [7.6, 12, 16.4]).map((x) => `M${x} 8V17`).join(''),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cradle', 'cot bed', 'baby cot', 'travel cot', 'playpen bed', 'where the baby sleeps',
    'request a crib', 'extra cot in room', 'bed with bars', 'newborn bed', 'bassinet',
    'infant sleep', 'put baby to bed', 'nursery furniture', 'rocking cradle', 'lullaby',
    'stay with a baby', 'bedside crib', 'is a cot free', 'tiny bed',
  ],
  tr: [
    'bebek karyolası', 'bebek odası', 'bebeğin uyuduğu yer', 'parmaklıklı küçük yatak',
    'sallanan bebek yatağı', 'oyun parkı yatak', 'seyahat yatağı bebek', 'bebek yatağı istiyorum',
    'ek beşik talebi', 'otelde bebek yatağı', 'ninni', 'bebeği uyutmak', 'yenidoğan yatağı',
    'anne yanı beşik', 'bebek uyku alanı', 'bebek mobilyası', 'odaya beşik koyun',
    'kenarları çubuklu yatak', 'bebek karyolası kirala', 'bebek geliyor hazırlık', 'minik yatak',
    'bebek düşmesin yatak', 'beşik ücretsiz mi', 'bebekle konaklama', 'yavru yatağı',
    'sallanan yatak',
  ],
};
