import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Investment', tr: 'Yatırım' },
  topic: 'Payment',
  sectors: ['finance'],
  words: {
    en: ['grow money', 'investment fund', 'savings growth'],
    tr: ['paranı büyüt', 'birikim fonu', 'getiri', 'fon'],
  },
};

export function draw(p) {
  const coin = (x, y) => path(rect(x, y, 14, 3.4), evenRadius(p, 1.7));
  return {
    body: [
      'M12.4 9.4C12.4 4.8 15.4 2 20.8 2C20.8 6.8 17.8 9.4 12.4 9.4z',
      'M11.6 11.2C11.6 7.2 8.8 4.8 3.8 4.8C3.8 9 6.6 11.2 11.6 11.2z',
    ],
    lines: ['M12 14V9.2'],
    solid: [coin(5, 14.2), coin(5, 18.8)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'invest', 'investing', 'plant growing from coin', 'money tree', 'grow your savings',
    'portfolio', 'my investments', 'pension fund', 'retirement savings', 'capital',
    'return on investment', 'put money to work', 'seed funding', 'investor relations',
    'earn interest', 'dividends', 'wealth growth', 'mutual fund', 'make money grow',
  ],
  tr: [
    'yatırım yap', 'paramı değerlendirmek istiyorum', 'parayı çoğaltmak', 'paradan para kazan',
    'büyüyen para', 'paradan filizlenen bitki', 'sikkeden çıkan fidan', 'paranın üstünde yaprak',
    'birikimimi büyüt', 'fon al', 'yatırım hesabım', 'portföy', 'portföyüm', 'emeklilik fonu',
    'bireysel emeklilik', 'getirisi ne', 'kazanç sağla', 'sermaye', 'girişime destek ol',
    'yatırımcı ilişkileri', 'yatırım seçenekleri', 'faiz getirisi', 'para ağacı',
    'geleceğe birikim', 'sermaye büyümesi', 'kâr payı',
  ],
};
