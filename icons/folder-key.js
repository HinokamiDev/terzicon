import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Folder key', tr: 'Klasör anahtarı' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['folder access', 'folder permissions', 'encrypted folder', 'private folder'],
    tr: ['klasör izinleri', 'şifreli klasör', 'gizli klasör', 'klasör erişimi'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 3.6],
          [9.2, 3.6],
          [11.6, 6.6, 0.4],
          [22, 6.6],
          [22, 20.4],
          [2, 20.4],
        ],
        evenRadius(p, 2.2),
      ),
    ],
    details: [circle(8.7, 13.4, 2.1), 'M10.8 13.4H17.2V15.6M14 13.4V15.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'folder with a key', 'unlock folder', 'who can open this folder', 'folder password',
    'secure folder', 'access rights', 'confidential files', 'protected documents',
    'give access to folder', 'restricted folder', 'open with password', 'credentials folder',
    'secret files', 'keys folder', 'keep others out my files', 'cant get into the folder',
    'folder access denied', 'locked drawer of files', 'hr files', 'client only files',
    'grant permission', 'ssh keys', 'forgot folder password', 'dealer documents login',
    'private archive',
  ],
  tr: [
    'anahtarlı klasör', 'klasörü şifrele', 'klasör şifresi', 'klasörün kilidini aç',
    'bu klasörü kim açabilir', 'klasöre erişim ver', 'erişim hakkı', 'gizli dosyalarım',
    'güvenli klasör', 'özel belgeler', 'klasöre izin iste', 'parolayla açılan klasör',
    'korumalı klasör', 'yetkili klasörü', 'anahtarların durduğu klasör',
    'dosyalarımı başkası açmasın', 'çocuklar bu dosyalara girmesin', 'klasöre giremiyorum',
    'erişim reddedildi klasör', 'üstünde anahtar olan dosya dolabı', 'kilitli dosya gözü',
    'mahrem evrak', 'folder şifresi', 'özlük dosyaları', 'yetki tanımla', 'müşteri özel belgeleri',
    'bayi dosya girişi', 'klasör parolası unuttum', 'ssh anahtarları', 'sertifika klasörü',
    'izinli kişiler klasörü',
  ],
};
