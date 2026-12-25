import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Siren', tr: 'Alarm sireni' },
  topic: 'Account and security',
  sectors: ['home', 'health', 'automotive'],
  words: {
    en: ['emergency light', 'beacon', 'alarm'],
    tr: ['tepe lambası', 'ikaz lambası', 'acil durum'],
  },
};

export function draw(p) {
  return {
    body: ['M5.4 17V13.8A6.6 6.6 0 0 1 18.6 13.8V17z'],
    details: p.simple ? null : ['M9.4 14A2.8 2.8 0 0 1 12.2 11.2'],
    solid: [path(rect(3, 18.4, 18, 3.6), evenRadius(p, 1.2))],
    lines: [`M12 ${round(2 + capInset(p))}V4.8`, 'M4.2 5L5.9 6.9', 'M19.8 5L18.1 6.9'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'siren', 'emergency light', 'alarm siren', 'beacon', 'flashing light', 'warning light',
    'police light', 'red light', 'emergency', 'ambulance siren', 'fire alarm', 'burglar alarm',
    'alarm went off', 'evacuate', 'rotating light', 'code red', 'urgent alert', 'high priority',
    'security alarm', 'something is badly wrong', 'protect my house', 'light on a police car',
    'spinning red lamp', 'loud warning noise', 'sos button', 'air raid siren', 'alarm systems',
    'alarm installation', 'blue lights', 'need help right now', 'incident alert',
  ],
  tr: [
    'siren', 'alarm sireni', 'tepe lambası', 'çakar', 'ikaz lambası', 'dönen lamba', 'acil durum',
    'polis lambası', 'ambulans sireni', 'yangın alarmı', 'hırsız alarmı', 'alarm çalıyor',
    'kırmızı alarm', 'uyarı ışığı', 'tahliye', 'siren sesi', 'çok acil', 'güvenlik alarmı',
    'flaşör', 'deprem oldu uyarısı', 'evi hırsıza karşı korumak', 'bir şeyler ters gidiyor',
    'bas bas bağıran lamba', 'arabanın tepesinde dönen ışık',
    'polis arabasının üstündeki mavi lamba', 'canavar düdüğü', 'acil çağrı butonu',
    'beacon lambası', 'yardım çağır', 'alarm sistemleri', 'alarm kurulumu', 'ivedi bildirim',
    'son dakika uyarısı', 'sığınağa inin',
  ],
};
