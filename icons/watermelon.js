import { circle } from '#draw';

export const about = {
  name: { en: 'Watermelon', tr: 'Karpuz' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['melon slice', 'summer fruit'], tr: ['karpuz dilimi', 'yaz meyvesi', 'kavun'] },
};

export function draw(p) {
  return {
    body: ['M2 7.6H22A10 10 0 0 1 2 7.6z'],
    details: ['M5.8 7.6A6.2 6.2 0 0 0 18.2 7.6'],
    dots: p.simple ? null : [circle(10, 9.6, 0.85), circle(14, 9.6, 0.85), circle(12, 11.8, 0.85)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'watermelon', 'watermelon slice', 'summer fruit', 'fruit', 'juicy', 'melon seeds', 'picnic',
    'refreshing', 'produce', 'greengrocer', 'red slice', 'summer treat', 'green outside red inside',
    'fruit with black seeds', 'big striped fruit', 'spit out the seeds', 'cold fruit on hot day',
    'fruit stand', 'seedless', 'slice of fruit triangle', 'rind', 'pool party food',
    'feta and mint',
  ],
  tr: [
    'karpuz', 'karpuz dilimi', 'yaz meyvesi', 'kırmızı dilim', 'siyah çekirdekli', 'sulu meyve',
    'manav', 'serinlemek', 'bostan', 'diyarbakır karpuzu', 'piknik', 'meyve', 'yazlık lezzet',
    'pazar', 'yazın buz gibi yenen', 'dışı yeşil içi kırmızı', 'çekirdeği siyah kırmızı meyve',
    'peynirle yenen meyve', 'kabuğu çizgili büyük meyve', 'kesmece', 'adana karpuzu', 'kapuz',
    'karpuz peynir', 'üçgen dilim meyve', 'yaz menüsü', 'sıcakta ferahlatan', 'karpuz kollu',
    'bir koltukta iki karpuz',
  ],
};
