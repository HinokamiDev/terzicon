import { capInset, movePath, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Clover', tr: 'Yonca' },
  topic: 'Weather and nature',
  sectors: ['home', 'books'],
  words: {
    en: ['four leaf clover', 'shamrock', 'lucky charm'],
    tr: ['dört yapraklı yonca', 'şans yaprağı', 'uğur'],
  },
};

/** Four heart shaped leaves that stay apart, so that the middle does not fill up. */
export function draw(p) {
  const leaf = 'M11.3 11.3L11.3 5.4A3.4 3.4 0 0 0 4.6 4.6A3.4 3.4 0 0 0 5.4 11.3z';
  const place = (data) => movePath(data, 0.72, 0.1, 0.94);
  return {
    body: [0, 90, 180, 270].map((turn) => place(rotatePath(leaf, turn))),
    lines: [
      `M12 ${round(12.6 + capInset(p))}C12 16.4 12.6 19.4 ${round(15 - capInset(p) * 0.4)} ${round(22.6 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'clover', 'four leaf clover', 'shamrock', 'luck', 'lucky', 'good luck', 'fortune',
    'try your luck', 'charm', 'raffle', 'saint patrick', 'irish', 'ireland', 'lucky clover',
    'trefoil', 'clover leaf', 'st paddys day', 'feeling lucky', 'wish me luck', 'lucky draw',
    'rare four leaf find', 'talisman', 'lottery', 'irish pub', 'fingers crossed', 'bring me luck',
    'enter the giveaway', 'spin to win', 'luck of the irish', 'green leaf with four parts',
    'pressed in a book', 'sweepstakes',
  ],
  tr: [
    'yonca', 'dört yapraklı yonca', 'şans', 'şanslı', 'uğur', 'bol şans', 'uğur getirsin', 'talih',
    'şansımı dene', 'çekiliş', 'yonca yaprağı', 'kısmet', 'uğurlu', 'irlanda yaprağı',
    'yeşil yonca', 'şans yaprağı', 'çayır otu', 'bugün şanslı günüm', 'tarla yoncası',
    'şansın bol olsun', 'üç yapraklı yonca', 'üçgül', 'tirfil', 'nazar değmesin',
    'şans getiren bitki', 'dört yapraklısını bulmak zor', 'şans tılsımı', 'milli piyango',
    'loto oynayacağım', 'çevir kazan', 'talihliler listesi', 'hediye çekilişine katıl',
    'defterin arasında kurutulan yaprak', 'sınavda şans dile', 'irlanda pub', 'şans kolyesi',
  ],
};
