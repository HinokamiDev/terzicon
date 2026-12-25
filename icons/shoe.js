import { maxRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Shoe', tr: 'Ayakkabı' },
  label: { en: 'Shoes', tr: 'Ayakkabı' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'baby'],
  words: { en: ['sneaker', 'shoes', 'sneakers', 'footwear'], tr: ['spor ayakkabı', 'bot'] },
  aliases: { sfSymbols: ['shoe'] },
};

export function draw(p, behindSign) {
  // With a sign the shoe is a little lower, so that it fits under the sign in one piece.
  const upper = behindSign
    ? [
        [2, 8.4, 0.4],
        [4.8, 9.8, 0.6],
        [8.2, 7.4, 0.4],
        [12.4, 12.6, 0.8],
        [18.6, 13.6, 0.8],
        [22, 16.2],
      ]
    : [
        [2, 6, 0.4],
        [5.2, 8, 0.6],
        [9.4, 5.2, 0.4],
        [14.6, 11, 0.8],
        [19.6, 12.2, 0.8],
        [22, 15],
      ];
  const bottom = behindSign ? 21 : 19;
  // Thick lines need more height, or the sole fills up.
  const sole = `M2 ${round(bottom - Math.min(4.3, Math.max(3.4, 1.1 + p.weight * 1.45)))}H22`;
  return {
    body: [path([...upper, [22, bottom], [2, bottom]], maxRadius(p, 2.4))],
    details: [p.simple || behindSign ? sole : `${sole}M10 11.2L12.2 9.2`],
  };
}

export const options = { signCorner: 'top' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shoe', 'shoes', 'sneakers', 'footwear', 'trainers', 'running shoe', 'boots', 'kicks',
    'lace up shoe', 'sports shoe', 'shoe section', 'my feet hurt', 'start running',
    'something for my feet', 'size forty two', 'tie the laces', 'plimsolls',
    'comfortable walking pair', 'heels', 'non slip sole', 'gym kicks', 'loafers', 'school pair',
  ],
  tr: [
    'ayakkabı', 'spor ayakkabı', 'sneaker', 'bot', 'ayakkabılar', 'koşu ayakkabısı', 'pabuç',
    'günlük ayakkabı', 'ayakkabı reyonu', 'bağcıklı ayakkabı', 'ayağıma giyecek', 'ayak numarası',
    'kundura', 'yürüyüş ayakkabısı', 'ayaklarım ağrıyor', 'ayağıma vurdu', 'ne giyeyim yürürken',
    'koşuya başlıyorum', 'kırk iki numara', 'iskarpin', 'çarık', 'potin', 'bağcığı çözüldü',
    'tabanı kaymayan', 'okula giyilecek', 'ayağa giyilen', 'topuklu', 'terlik değil kapalı',
    'spor pabuç', 'çizme', 'adım atarken',
  ],
};
