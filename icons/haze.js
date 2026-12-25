import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Haze', tr: 'Pus' },
  topic: 'Weather and nature',
  sectors: ['travel', 'health'],
  words: {
    en: ['hazy', 'smog', 'air pollution', 'air quality'],
    tr: ['puslu hava', 'hava kirliliği', 'hava kalitesi'],
  },
};

export function draw(p) {
  const cap = capInset(p);
  const top = round(2 + cap * 0.8);
  return {
    body: [circle(12, 10.2, 4.2)],
    lines: [
      `M12 ${top}V3.4M5.6 3.8L6.9 5.1M18.4 3.8L17.1 5.1M${round(2 + cap)} 10.2H4.6M19.4 10.2H${round(22 - cap)}`,
      `M${round(3 + cap)} 17.4H${round(17 - cap)}M${round(7 + cap)} 21.2H${round(21 - cap)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'haze', 'hazy', 'hazy sunshine', 'smog', 'air pollution', 'air quality', 'dust in the air',
    'murky sky', 'hazy weather', 'poor air', 'hazy skyline', 'sun behind mist', 'sun and lines',
    'pale sun', 'desert dust', 'dusty air', 'should i open the window', 'wildfire smoke',
    'cant see across the bay', 'air looks dirty', 'sun barely visible', 'aqi',
    'keep the windows shut', 'saharan dust', 'blurry horizon', 'grey layer over the city',
    'wear a mask outside', 'smoky air',
  ],
  tr: [
    'pus', 'puslu', 'puslu hava', 'puslu güneş', 'hava kirliliği', 'kirli hava', 'hafif sis',
    'toz bulutu', 'buğulu hava', 'güneş ve çizgiler', 'çöl tozu', 'boğucu hava', 'hava kalitesi',
    'pus çökmüş', 'puslu manzara', 'soluk güneş', 'sisin içinde güneş', 'toz taşınımı',
    'bugün hava kirli mi', 'duman çökmüş', 'karşı kıyı görünmüyor', 'hava bulanık',
    'güneş zor seçiliyor', 'nefes alınmıyor dışarıda', 'camı açma hava kötü',
    'şehrin üstünde gri tabaka', 'puslanmak', 'sahra tozu geliyor', 'hava kirliliği haritası',
    'partikül madde', 'soba dumanı', 'astımlılar dışarı çıkmasın', 'buğu', 'görüş mesafesi düşük',
  ],
};
