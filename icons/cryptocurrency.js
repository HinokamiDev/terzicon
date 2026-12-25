import { circle } from '#draw';

export const about = {
  name: { en: 'Cryptocurrency', tr: 'Kripto para' },
  topic: 'Payment',
  sectors: ['finance'],
  words: {
    en: ['bitcoin', 'crypto', 'digital currency', 'blockchain'],
    tr: ['dijital para', 'coin', 'blok zinciri'],
  },
  aliases: { sfSymbols: ['bitcoinsign.circle', 'bitcoinsign'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: [
      'M9.6 7.6H12.8A2.2 2.2 0 0 1 12.8 12H9.6zM9.6 12H13.4A2.3 2.3 0 0 1 13.4 16.6H9.6z',
      ...(p.simple ? [] : ['M10.6 5.8V7.4M13 5.8V7.4M10.6 16.8V18.2M13 16.8V18.2']),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'crypto', 'cryptocurrency', 'bitcoin coin', 'digital currency', 'virtual currency',
    'blockchain', 'pay with bitcoin', 'crypto wallet', 'crypto exchange', 'mining', 'coin',
    'buy bitcoin', 'internet money', 'coin with a b', 'letter b money', 'we accept crypto',
    'ethereum', 'stablecoin', 'token sale', 'cold wallet', 'decentralized money', 'satoshi',
  ],
  tr: [
    'bitcoin', 'btc', 'kripto para', 'kripto', 'sanal para', 'dijital para', 'bitcoin madeni para',
    'bitcoin ile öde', 'kripto cüzdan', 'blok zinciri', 'bitcoin fiyatı', 'koin', 'kripto borsası',
    'madencilik', 'sanal döviz', 'kripto al sat', 'coin almak istiyorum', 'bitkoin', 'bit coin',
    'internet parası', 'elle tutulmayan para', 'b harfli para', 'üstünde b olan altın para',
    'kripto ile ödeme kabul edilir', 'soğuk cüzdan', 'token satışı', 'kripto kazandırır mı',
    'bitcoin çıkarmak', 'merkeziyetsiz para',
  ],
};
