import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Traffic', tr: 'Trafik' },
  topic: 'Vehicles',
  sectors: ['automotive', 'logistics'],
  words: { en: ['traffic light', 'fine'], tr: ['trafik ışığı', 'trafik cezası', 'ceza'] },
};

export function draw(p) {
  return {
    body: [path(rect(6.6, 2, 10.8, 20), p)],
    dots: [circle(12, 6.7, 1.7), circle(12, 12, 1.7), circle(12, 17.3, 1.7)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'traffic', 'traffic light', 'stoplight', 'traffic signal', 'red light', 'road conditions',
    'congestion', 'traffic fine', 'signal lights', 'semaphore', 'green light', 'traffic jam',
    'stuck on the road', 'red yellow green', 'stop and go', 'intersection', 'speeding ticket',
    'driving rules', 'rush hour', 'is the road busy', 'crossing lights', 'commute',
    'driving license', 'wait at the lights',
  ],
  tr: [
    'trafik', 'trafik ışığı', 'trafik lambası', 'kırmızı ışık', 'trafik cezası', 'sinyalizasyon',
    'yol durumu', 'yoğunluk', 'üç ışıklı direk', 'yeşil ışık', 'trafik kuralları', 'sıkışıklık',
    'ceza sorgula', 'ışıklar', 'yollar tıkalı', 'kaçta çıksam yetişirim', 'dur geç işareti',
    'kırmızı sarı yeşil', 'kavşak', 'kırmızıda geçtim', 'radar cezası', 'ehliyet', 'hız sınırı',
    'yol kapalı mı', 'adım adım ilerliyor', 'köprü kaç dakika', 'sürücü kuralları',
    'yayalar için ışık', 'plakama yazılan ceza', 'yol çalışması',
  ],
};
