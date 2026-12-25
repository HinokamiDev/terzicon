import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Toothbrush', tr: 'Diş fırçası' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'health'],
  words: {
    en: ['brush teeth', 'oral care', 'dental hygiene'],
    tr: ['diş fırçala', 'ağız bakımı', 'macun'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    body: [path(rect(2, 14.6, 20, 5.4), evenRadius(p, 2.7))],
    lines: [
      `M13 15V${round(9 + c)}M16.6 15V${round(9 + c)}M20.2 15V${round(9 + c)}`,
      `M${round(11.4 + c)} 5.4C13.4 3.2 15 3.4 16.6 4.8S20 6.4 ${round(22 - c)} 4.2`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'toothbrush', 'brush teeth', 'dental care', 'oral hygiene', 'teeth cleaning', 'dentist',
    'bathroom', 'toiletries', 'toothpaste', 'dental', 'hygiene', 'personal care', 'brushing',
    'bad breath', 'yellow teeth', 'electric toothbrush', 'before bed routine',
    'brush head replacement', 'prevent cavities', 'soft bristles', 'hotel dental kit',
    'thing by the bathroom sink', 'clean my teeth', 'kids toothbrush', 'travel toothbrush',
  ],
  tr: [
    'diş fırçası', 'fırça', 'diş fırçalamak', 'ağız bakımı', 'diş bakımı', 'diş temizliği',
    'diş sağlığı', 'banyo', 'dişçi', 'diş hekimi', 'hijyen', 'kişisel bakım', 'sabah rutini',
    'diş macunu', 'ağız hijyeni', 'dişlerim sararmış', 'ağzım kokuyor', 'nefesim kötü',
    'yatmadan önce diş', 'şarjlı diş fırçası', 'elektrikli diş fırçası', 'misvak',
    'saplı küçük fırça', 'lavabo kenarındaki fırça', 'fırça başlığı', 'yumuşak kıllı fırça',
    'çürük olmasın diye', 'otelde diş kiti', 'tek kullanımlık fırça', 'çocuk diş fırçası',
  ],
};
