import { round } from '#draw';

export const about = {
  name: { en: 'Half shield', tr: 'Yarım kalkan' },
  topic: 'Account and security',
  sectors: ['software'],
  words: {
    en: ['partial protection', 'basic protection', 'medium security', 'half protected'],
    tr: ['kısmi koruma', 'temel koruma', 'orta güvenlik', 'yarı korumalı'],
  },
};

export function draw(p) {
  const inset = p.weight + 1.4;
  const at = (x, y) => `${round(x)} ${round(y)}`;
  const side = 20.6 - inset;
  const top = 5 + inset * 0.75;
  return {
    body: [
      p.sharp
        ? 'M12 2L20.6 5V11.4C20.6 16.8 17 20.4 12 22C7 20.4 3.4 16.8 3.4 11.4V5z'
        : 'M11.3 2.25C11.75 2.08 12.25 2.08 12.7 2.25L19.4 4.7C20.1 4.95 20.6 5.65 20.6 6.4V11.4C20.6 16.6 17.2 20.1 12.6 21.8C12.2 21.95 11.8 21.95 11.4 21.8C6.8 20.1 3.4 16.6 3.4 11.4V6.4C3.4 5.65 3.9 4.95 4.6 4.7z',
    ],
    dots: [
      `M${at(12, 2 + inset * 1.06)}L${at(side, top)}V11.4C${at(side, 14.9)} ${at(15.4, 17.3)} ${at(12, 21.9 - inset * 1.08)}z`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'half filled shield', 'shield half dark', 'limited protection', 'security level',
    'privacy level', 'moderate security', 'some protection off', 'balanced protection',
    'standard protection', 'incomplete security', 'improve my security', 'security score',
    'partly secure', 'two tone shield', 'tracking protection', 'not fully protected',
    'finish securing account', 'antivirus partly on', 'weak defense', 'medium password strength',
    'ad blocker', 'privacy guard', 'heraldic split shield', 'stop trackers', 'vpn protection',
    'shield split down the middle', 'protection at half',
  ],
  tr: [
    'yarısı dolu kalkan', 'yarım kalkan', 'yarısı koyu kalkan', 'sınırlı koruma',
    'güvenlik seviyesi', 'koruma düzeyi', 'gizlilik düzeyi', 'standart koruma', 'dengeli koruma',
    'güvenliğim eksik', 'güvenliği artır', 'güvenlik puanı', 'tam korumalı değil',
    'bazı korumalar kapalı', 'iki renkli kalkan', 'takip koruması', 'korumam yarım kalmış',
    'virüs koruması eksik', 'antivirüs kısmen açık', 'güvenlik ayarlarını tamamla',
    'iki parçalı arma', 'yarısı boyalı siper', 'şifren orta güçte', 'tehlikelere yarı açık',
    'hesabını güçlendir', 'orta seviye güvenlik', 'reklam engelleyici', 'gizlilik kalkanı',
    'vpn koruması', 'savunma zayıf', 'izlenmeyi engelle', 'kısmen güvende',
  ],
};
