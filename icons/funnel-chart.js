import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Funnel chart', tr: 'Huni grafiği' },
  topic: 'Software and work',
  sectors: ['software', 'finance'],
  words: {
    en: ['sales funnel', 'conversion funnel', 'marketing funnel', 'conversion rate'],
    tr: ['satış hunisi', 'dönüşüm hunisi', 'pazarlama hunisi', 'dönüşüm oranı'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1.4);
  return {
    // One bar for each step; the last and shortest is the result.
    body: [path(rect(2, 2.8, 20, 5.8), soft), path(rect(5.2, 10.1, 13.6, 5.8), soft)],
    solid: [path(rect(8.6, 17.4, 6.8, 3.8), soft)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'funnel graph', 'shrinking bars', 'bars getting shorter', 'pipeline stages', 'sales pipeline',
    'drop off', 'where do users leave', 'steps to purchase', 'lead stages', 'checkout funnel',
    'visitors to buyers', 'stage by stage', 'narrowing chart', 'customer journey steps',
    'how many people buy', 'conversion steps', 'lots of visits no sales', 'people abandon the cart',
    'wide top narrow bottom', 'upside down pyramid of bars', 'which step loses customers',
    'crm report', 'leads to deals', 'top of funnel', 'tofu mofu bofu', 'boost conversions',
    'hiring stages', 'from ad to sale',
  ],
  tr: [
    'daralan çubuklar', 'gittikçe kısalan çubuklar', 'aşama aşama azalma', 'satış aşamaları',
    'müşteri nerede vazgeçiyor', 'kaç kişi satın aldı', 'ziyaretçiden müşteriye',
    'sepet terk oranı', 'satın alma adımları', 'aday müşteri aşamaları', 'kademeli grafik',
    'dönüşüm adımları', 'huni raporu', 'üyelik adımları', 'ters piramit grafik', 'kayıp oranı',
    'ziyaret çok satış yok', 'müşteriler sepette kalıyor', 'kaçı alışveriş yaptı',
    'yukarısı geniş altı dar', 'üst üste kısalan şeritler', 'hangi adımda kaçıyorlar', 'fanel',
    'satış fanılı', 'crm raporu', 'potansiyel müşteri takibi', 'reklamdan satışa', 'dönüşümü artır',
    'başvurudan işe alıma', 'eleme aşamaları',
  ],
};
