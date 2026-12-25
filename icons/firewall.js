import { capInset, evenRadius, movePath, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Firewall', tr: 'Güvenlik duvarı' },
  topic: 'Account and security',
  sectors: ['software'],
  words: {
    en: ['network protection', 'network security', 'brick wall with flame'],
    tr: ['ağ koruması', 'ağ güvenliği', 'ateş duvarı'],
  },
};

const FLAME =
  'M12.4 2C12.8 6 19.4 8.8 19.4 14.6A7.4 7.4 0 0 1 4.6 14.6C4.6 11.6 6.2 9.6 7.4 7.6C7.9 9.4 8.7 10.3 9.8 10.6C9.2 7.2 10.4 4.2 12.4 2z';

export function draw(p) {
  return {
    body: [path(rect(2, 2, 20, 18.6), evenRadius(p, 1.8))],
    details: [`M2 8.2H22M2 14.4H${round(11.4 - capInset(p))}M12 2V8.2M7.4 8.2V14.4`],
    cutouts: ['M0 8.2H24M0 14.4H13M12 0V8.2M7.4 8.2V14.4'],
    // Everything right of the flame goes too, so that no sliver of the wall is left.
    gap: ['M16.4 8.2H24V24H13C11.4 22 10.9 19.2 11.6 16.6C12.2 14.4 13.2 12.8 14.6 11.8z'],
    solid: [movePath(FLAME, 9.8, 8, 0.64)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'firewall', 'brick wall on fire', 'network security', 'block attacks', 'protect the network',
    'blocked by firewall', 'allow through firewall', 'firewall rules', 'stop hackers',
    'block traffic', 'server protection', 'port blocked', 'wall and flame', 'cyber security',
    'filter traffic', 'web application firewall', 'my network got hacked',
    'keep intruders off the network', 'burning bricks', 'site blocked at work', 'ip blocking',
    'open a port', 'waf', 'ddos protection', 'intrusion prevention', 'wall that keeps hackers out',
    'inbound rules', 'managed network security',
  ],
  tr: [
    'güvenlik duvarı', 'ateş duvarı', 'ağ güvenliği', 'saldırıyı engelle', 'ağı koru',
    'güvenlik duvarına takıldı', 'güvenlik duvarı kuralı', 'port kapalı', 'hackerdan koru',
    'trafiği engelle', 'sunucu koruması', 'tuğla duvar ve alev', 'siber güvenlik',
    'bağlantıyı engelle', 'dışarıdan erişimi kapat', 'izin verilen adresler',
    'siteye erişim engellendi', 'bilgisayarıma sızdılar', 'okulda siteler kapalı',
    'internetin bekçisi', 'yanan tuğla duvar', 'alevli duvar', 'fayrvol', 'fayırvol',
    'şirket ağı girmeme izin vermiyor', 'virüs girmesin diye duvar', 'port aç', 'ip engelleme',
    'saldırı önleme sistemi', 'ddos koruması', 'kurumsal ağ güvenliği hizmeti',
  ],
};
