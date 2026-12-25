import { capInset, evenRadius, ground, path, rect, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Legal', tr: 'Hukuk' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['gavel', 'court', 'law', 'auction', 'terms', 'lawyer'],
    tr: ['tokmak', 'mahkeme', 'yasal uyarı', 'açık artırma', 'avukat', 'kullanım koşulları'],
  },
};

export function draw(p) {
  return {
    body: [rotatePath(path(rect(5.8, 2.6, 12.4, 7.4), evenRadius(p, 1.4)), -45)],
    lines: [rotatePath(`M12 10L12 ${round(25 - capInset(p))}`, -45), ground(p, 2, 12.4)],
    details: p.simple ? null : [rotatePath('M9 2.6L9 10M15 2.6L15 10', -45)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wooden hammer', 'judge', 'sue', 'i need a lawyer', 'attorney', 'legal advice', 'my rights',
    'terms of service', 'law firm', 'going once going twice', 'place a bid', 'regulations', 'gavel',
    'court', 'law', 'legal', 'justice', 'judgment', 'verdict', 'auction', 'lawsuit', 'legal terms',
    'ruling', 'bidding',
  ],
  tr: [
    'haklarım neler', 'dava açmak istiyorum', 'hukuk bürosu', 'avukata danış', 'sözleşme şartları',
    'hukuki destek', 'mahkemeye ver', 'yargıç', 'tahta çekiç', 'adliye', 'satıyorum sattım',
    'kanuni haklar', 'kvkk', 'mevzuat', 'boşanma davası', 'hakim tokmağı', 'tokmak', 'mahkeme',
    'hukuk', 'adalet', 'dava', 'karar', 'yasal', 'kanun', 'avukat', 'açık artırma', 'müzayede',
    'yargı', 'yasal bilgiler', 'hüküm',
  ],
};
