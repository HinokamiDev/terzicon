import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Stock chart', tr: 'Borsa grafiği' },
  topic: 'Payment',
  sectors: ['finance'],
  words: {
    en: ['candlestick chart', 'stock market', 'trading', 'shares'],
    tr: ['mum grafik', 'hisse senedi', 'canlı borsa', 'alım satım'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(2.4, 8, 5.2, 8.4), evenRadius(p, 1.1)),
      path(rect(16.4, 9.6, 5.2, 8.4), evenRadius(p, 1.1)),
    ],
    solid: [path(rect(9.4, 5, 5.2, 8.6), evenRadius(p, 1.1))],
    lines: [
      `M5 ${round(4 + capInset(p))}V8M5 16.4V${round(20 - capInset(p))}`,
      `M12 ${round(2 + capInset(p))}V5M12 13.6V${round(18 - capInset(p))}`,
      `M19 ${round(5.6 + capInset(p))}V9.6M19 18V${round(22 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'candlestick', 'stocks', 'stock chart', 'crypto chart', 'buy sell screen', 'green and red bars',
    'boxes with wicks', 'technical analysis', 'price movement', 'open high low close',
    'forex chart', 'trade view', 'how are my stocks', 'exchange', 'live market', 'trading chart',
    'ohlc', 'investor chart',
  ],
  tr: [
    'mum grafiği', 'borsa', 'hisse', 'hisse fiyatı', 'piyasalar', 'kripto grafiği', 'coin grafiği',
    'al sat ekranı', 'yeşil kırmızı çubuklar', 'fitilli dikdörtgenler', 'mumlar', 'market',
    'teknik analiz', 'fiyat hareketi', 'açılış kapanış', 'borsada ne oldu', 'hisselerim nasıl',
    'döviz grafiği', 'trade ekranı', 'yatırımcı grafiği', 'piyasa durumu', 'günlük iniş çıkış',
    'borsa takibi', 'işlem ekranı', 'parite grafiği', 'canlı piyasa', 'fiyat grafiği',
  ],
};
