import { capInset, circle, line, noRadius, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Currency', tr: 'Para birimi' },
  topic: 'Payment',
  sectors: ['finance', 'travel'],
  words: {
    en: ['foreign exchange', 'exchange rate', 'currency converter'],
    tr: ['döviz', 'kur', 'döviz çevirici'],
  },
};

/** Two coins that change places; which money it is stays open. */
export function draw(p) {
  const tip = round(10.8 - p.weight * 0.71);
  const arrow =
    `M18 ${round(2 + capInset(p))}L18 ${tip}` +
    line(
      [
        [14.8, round(tip - 3.2)],
        [18, tip],
        [21.2, round(tip - 3.2)],
      ],
      noRadius(p),
    );
  const r = p.simple ? 4.7 : 5;
  return {
    body: [circle(2 + r, 2 + r, r), circle(22 - r, 22 - r, r)],
    dots: p.simple ? [] : ['M6.1 5.4H7.9V8.6H6.1z', 'M16.1 15.4H17.9V18.6H16.1z'],
    lines: [arrow, rotatePath(arrow, 180)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'currency', 'currencies', 'exchange', 'forex', 'foreign exchange', 'exchange rate',
    'currency converter', 'change currency', 'choose currency', 'convert money', 'exchange office',
    'monetary unit', 'fx', 'coins with arrows', 'buy foreign money', 'pay in another currency',
    'travel money', 'how much in euros', 'multi currency account', 'show prices in dollars',
    'going abroad need cash', 'what money do they use', 'swap my cash', 'bureau de change',
    'money changer', 'prices in my currency', 'currency switcher', 'usd eur gbp', 'legal tender',
    'leftover holiday money',
  ],
  tr: [
    'para birimi', 'döviz', 'kur', 'para birimi seç', 'döviz çevir', 'parite', 'yabancı para',
    'döviz kuru', 'hangi parayla', 'para çevirici', 'döviz bürosu', 'döviz al sat', 'parayı bozdur',
    'para bozdurmak', 'güncel kur', 'kur farkı', 'başka para biriminde öde', 'dövizli hesap',
    'kaç lira ediyor', 'elimde yabancı para var', 'yurt dışına çıkıyorum para lazım',
    'fiyatı dolar olarak göster', 'lirayla ödemek istiyorum', 'iki paranın arasında oklar',
    'paranın cinsi', 'sarraf', 'kambiyo', 'change ofisi', 'döviz büfesi', 'fiyat hangi birimden',
    'para birimini değiştir', 'dolar euro sterlin', 'havaalanında para değiştirme',
  ],
};
