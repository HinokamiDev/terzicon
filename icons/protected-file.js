export const about = {
  name: { en: 'Protected file', tr: 'Gizli belge' },
  topic: 'Time and documents',
  sectors: ['core', 'finance', 'software'],
  words: {
    en: ['locked document', 'private file', 'confidential'],
    tr: ['kilitli dosya', 'şifreli belge', 'gizlilik'],
  },
  aliases: { lucide: ['file-lock'] },
};

export const mark = { base: 'document', sign: 'lock' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'locked file', 'encrypted document', 'password protected pdf', 'paper with padlock',
    'secure document', 'restricted file', 'classified', 'lock this file', 'read only document',
    'cannot open needs password', 'access required', 'sensitive records', 'private paperwork',
    'protect my data', 'sealed contract', 'secure vault file', 'authorised only', 'encrypt file',
    'nda document', 'for your eyes only',
  ],
  tr: [
    'kilitli belge', 'dosyayı şifrele', 'parolalı dosya', 'asma kilitli kağıt', 'gizli evrak',
    'sadece yetkililer görsün', 'erişime kapalı dosya', 'belgeyi kilitle', 'korumalı pdf',
    'kimse açamasın', 'kişisel verilerim korunsun', 'güvenli doküman', 'kvkk metni kilitli',
    'sözleşme gizliliği', 'salt okunur belge', 'değiştirilemez dosya', 'izin gerekiyor belge',
    'dosya açılmıyor şifre istiyor', 'mahrem belge', 'güvenli arşiv', 'hassas bilgi içeren dosya',
    'şifre koyulan evrak', 'yetkisiz erişim yok', 'mühürlü evrak', 'gizlilik dereceli',
    'özel dosyalarım',
  ],
};
