import { capInset, ground, round } from '#draw';

export const about = {
  name: { en: 'Pharmacy', tr: 'Eczane' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['chemist', 'drugstore', 'mortar and pestle', 'prescription'],
    tr: ['nöbetçi eczane', 'havan', 'ilaç hazırlama', 'reçete'],
  },
};

export function draw(p) {
  return {
    body: ['M4 11H20L19 16A4.8 4.8 0 0 1 14.4 19.8H9.6A4.8 4.8 0 0 1 5 16z'],
    lines: [
      `M${round(2 + capInset(p))} 10.4H${round(22 - capInset(p))}`,
      `M12.4 10.4L17 ${round(2.4 + capInset(p))}`,
      ground(p, 7, 17),
    ],
    details: p.simple ? null : ['M12 12.4V17.6M9.6 15H14.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pharmacist', 'apothecary', 'dispensary', 'buy medicine', 'medicine shop', 'i need medicine',
    'refill prescription', 'pick up prescription', 'over the counter', 'painkillers', 'vitamins',
    'nearest pharmacy', 'open pharmacy tonight', 'late night pharmacy', 'bowl and pestle',
    'grind herbs', 'health products', 'medication', 'drug store', 'ask a pharmacist',
  ],
  tr: [
    'havan ve tokmak', 'havaneli', 'havanda dövmek', 'eczacı', 'eczacıya danış', 'ilaç al',
    'ilaç nereden alırım', 'ilacım bitti', 'ilaç yazdırmak', 'reçetemi göster', 'reçetesiz ilaç',
    'en yakın eczane', 'bu gece açık eczane', 'gece açık eczane', 'ilaç satan yer', 'ağrı kesici',
    'vitamin', 'dermokozmetik', 'sağlık ürünleri', 'ilaç dükkânı', 'başım ağrıyor ilaç lazım',
    'kâse ve tokmak', 'sarımsak döveceği', 'şifalı karışım', 'medikal ürünler',
  ],
};
