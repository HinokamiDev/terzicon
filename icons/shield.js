export const about = {
  name: { en: 'Shield', tr: 'Kalkan' },
  label: { en: 'Security', tr: 'Güvenlik' },
  hint: { en: 'General protection and privacy.', tr: 'Genel koruma ve gizlilik.' },
  topic: 'Account and security',
  sectors: ['core'],
  words: { en: ['security', 'protection'], tr: ['güvenlik', 'koruma'] },
  aliases: { sfSymbols: ['shield'] },
};

/** Left empty on purpose: a check, a car or a star gives it its meaning. */
export function draw(p) {
  return {
    body: [
      p.sharp
        ? 'M12 2L20.6 5V11.4C20.6 16.8 17 20.4 12 22C7 20.4 3.4 16.8 3.4 11.4V5z'
        : 'M11.3 2.25C11.75 2.08 12.25 2.08 12.7 2.25L19.4 4.7C20.1 4.95 20.6 5.65 20.6 6.4V11.4C20.6 16.6 17.2 20.1 12.6 21.8C12.2 21.95 11.8 21.95 11.4 21.8C6.8 20.1 3.4 16.6 3.4 11.4V6.4C3.4 5.65 3.9 4.95 4.6 4.7z',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'shield', 'security', 'protection', 'privacy', 'secure', 'safe', 'guard', 'privacy policy',
    'protected', 'data protection', 'safety', 'defense', 'is my data safe', 'knight armor piece',
    'keep me safe', 'antivirus', 'trust and safety', 'peace of mind', 'safeguard',
    'security settings', 'armor', 'protect my information', 'privacy settings', 'scam protection',
  ],
  tr: [
    'kalkan', 'güvenlik', 'koruma', 'gizlilik', 'güvende', 'güvenli', 'korumalı',
    'verilerim korunsun', 'gizlilik politikası', 'güvenli alışveriş', 'kişisel veriler', 'savunma',
    'emniyet', 'kvkk', 'bilgilerim güvende mi', 'başıma bir şey gelmesin',
    'dolandırılmak istemiyorum', 'korunaklı', 'şövalye siperi', 'siper', 'muhafaza',
    'virüsten koruma', 'güvenlik önlemleri', 'gizlilik ayarları', 'gönül rahatlığıyla',
    'hayat güvenliği', 'zırh', 'savaşçının elindeki koruyucu', 'içiniz rahat olsun',
    'kişisel bilgilerim saklansın',
  ],
};
