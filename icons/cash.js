import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Cash', tr: 'Nakit' },
  hint: { en: 'Payment in cash.', tr: 'Nakit ödeme.' },
  topic: 'Payment',
  sectors: ['shopping', 'logistics', 'finance'],
  words: { en: ['money', 'banknote'], tr: ['para', 'banknot', 'peşin'] },
  aliases: { sfSymbols: ['banknote'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 5, 20, 14), p)],
    dots: [circle(12, 12, 2.9)],
    details: p.simple ? null : ['M6 10.8V13.2M18 10.8V13.2'],
  };
}

export const options = { underSign: { details: null, dots: [circle(8.8, 12, 2.7)] } };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cash', 'banknote', 'money', 'paper money', 'bill', 'pay in cash', 'cash payment',
    'cash on delivery', 'currency note', 'cash price', 'notes', 'pay upfront', 'no card just money',
    'pay at the door', 'dollar bills', 'hard cash', 'greenbacks', 'pay the courier',
    'physical money', 'wad of notes', 'cash only', 'pay at counter', 'money in hand',
    'loose change', 'currency', 'note', 'dollar bill', 'cash and coins', 'coin', 'payment',
    'income', 'earnings', 'bills and change', 'funds',
  ],
  tr: [
    'nakit', 'banknot', 'para', 'kağıt para', 'peşin', 'nakit ödeme', 'peşin fiyat', 'elden ödeme',
    'kapıda nakit', 'kağıt paralar', 'nakit ödeyeceğim', 'cebimdeki para', 'kapıda ödeme',
    'peşinat', 'elime para geçsin', 'taksitsiz ödeyeyim', 'kart kullanmak istemiyorum',
    'kapıda parayla öderim', 'cepten para', 'akçe', 'mangır', 'efektif', 'kağıt para destesi',
    'teslimatta öderim', 'kasaya para ver', 'bozuk ve kağıt', 'para üstü', 'sıcak para', 'nakden',
    'para çekmek istiyorum', 'dolar', 'paralar', 'yeşil para', 'fatura değil kağıt para',
    'nakit kabul edilir', 'banknot ve madeni para', 'bozuk para', 'kağıt para ve metal para',
    'gelir', 'maaş', 'ödeme yap', 'kazanç', 'harçlık',
  ],
};
