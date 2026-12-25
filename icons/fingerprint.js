export const about = {
  name: { en: 'Fingerprint', tr: 'Parmak izi' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['touch id', 'biometric login', 'fingerprint login'],
    tr: ['biyometrik giriş', 'parmakla aç', 'kimlik doğrula'],
  },
  aliases: { sfSymbols: ['touchid'] },
};

export function draw(p) {
  return {
    lines: p.simple
      ? [
          'M4 12A8 8 0 0 1 20 12V14.6',
          'M8 20C8.6 17.6 8 15 8 12A4 4 0 0 1 16 12C16 15.6 16 18 15.2 20.4',
          'M12 12V17',
          'M4 16V16.2',
        ]
      : [
          'M5.2 5.4A9.6 9.6 0 0 1 21.4 12.2V14.6',
          'M2.8 16.4C3.2 14.6 2.6 13 2.8 11A9 9 0 0 1 3 9.8',
          'M7 20.2C7.8 17.8 7.2 14.8 7.2 12A4.8 4.8 0 0 1 16.8 12C16.8 15.6 16.8 18.4 15.8 21.2',
          'M12 12C12 15.6 12.2 18.8 11.2 21.6',
        ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'forget my password', 'log in without password', 'put your finger here',
    'finger not recognized', 'swirly lines', 'approve with finger', 'unlock phone', 'prove its me',
    'finger scanner', 'fingerprint reader', 'quick login', 'passkey', 'fingerprint', 'biometric',
    'touch unlock', 'authentication', 'identity', 'scan finger', 'thumbprint', 'security',
    'passwordless login', 'forensics', 'verify identity', 'unlock',
  ],
  tr: [
    'şifremi hep unutuyorum', 'şifre yazmadan gir', 'parmağını koy', 'parmak bastım',
    'ekrana parmağını bas', 'iç içe kıvrımlı çizgiler', 'parmak ucundaki çizgiler', 'polis kaydı',
    'parmağımı tanımıyor', 'hızlı giriş', 'güvenlik doğrulaması', 'ödemeyi parmakla onayla',
    'telefon kilidi', 'kimliğimi kanıtla', 'parmak izi', 'parmakla giriş', 'biyometrik',
    'kimlik doğrulama', 'parmağını okut', 'şifresiz giriş', 'güvenlik', 'kilidi parmakla aç',
    'parmak okuyucu', 'kimliğini doğrula', 'iz tarama', 'adli tıp', 'benzersiz kimlik',
    'güvenli giriş', 'parmak bas',
  ],
};
