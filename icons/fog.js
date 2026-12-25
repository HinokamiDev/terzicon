import { capInset, cloud, round } from '#draw';

export const about = {
  name: { en: 'Fog', tr: 'Sis' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['foggy', 'misty', 'low visibility'],
    tr: ['sisli hava', 'yoğun sis', 'görüş az'],
  },
};

// The two banks are shifted, so that they drift instead of underlining the cloud.
export function draw(p) {
  const cap = capInset(p);
  return {
    body: [cloud(12, 8.4, 0.8)],
    lines: [`M${round(3 + cap)} 17.4H${round(17 - cap)}M${round(7 + cap)} 21.2H${round(21 - cap)}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fog', 'foggy', 'cloud fog', 'misty', 'fog warning', 'low visibility', 'fog forecast',
    'dense fog', 'foggy morning', 'mist cloud', 'foggy weather', 'bridge in fog', 'fogbound',
    'cloud with lines under it', 'cannot see the road', 'flight delayed by fog',
    'drive carefully in fog', 'murky weather', 'turn on fog lights', 'ferry cancelled by fog',
    'pea soup', 'cant see ahead', 'thick mist', 'hazy road', 'smoky looking air',
    'clouds on the ground', 'spooky weather', 'fog advisory', 'grey morning',
  ],
  tr: [
    'sis', 'sisli', 'sisli hava', 'bulut ve sis', 'görüş mesafesi az', 'sis uyarısı', 'yolda sis',
    'göz gözü görmüyor', 'yoğun sis', 'bulut altında çizgiler', 'sisli sabah', 'görüş düşük',
    'önümü göremiyorum', 'sisli köprü', 'siste kalan şehir', 'sis basmış', 'sisten uçak kalkmıyor',
    'nemli sabah', 'sis bulutu', 'sis çöktü', 'arabada sis farını yak', 'pus çökmüş',
    'duman gibi hava', 'boğaz gemi trafiğine kapandı', 'vapur seferi iptal', 'dağ başı dumanlı',
    'burnunun ucunu görememek', 'hava kapalı ve dumanlı', 'kırağı ve sis', 'uçuşum sisten rötarlı',
    'süt gibi hava', 'zemin sisi', 'yayla dumanı', 'ürkütücü puslu orman', 'şoförlere sis uyarısı',
  ],
};
