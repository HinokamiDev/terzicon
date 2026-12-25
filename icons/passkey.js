import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Passkey', tr: 'Geçiş anahtarı' },
  topic: 'Account and security',
  sectors: ['finance', 'software'],
  words: {
    en: ['passwordless sign-in', 'biometric key', 'fingerprint key'],
    tr: ['şifresiz giriş', 'parmak izi anahtarı', 'biyometrik anahtar'],
  },
};

/** A fingerprint takes the place of the password; the account key icon has a person instead. */
export function draw(p) {
  const half = p.weight / 2;
  const bottom = round(22 - half);
  const tooth = round(22 - capInset(p));
  return {
    lines: [
      'M3 12.4V9.8A7 7 0 0 1 16.4 7.2',
      'M6.2 19.6C6.8 17.2 6.5 14.4 6.5 10A3.5 3.5 0 0 1 12.8 8',
      'M10 11C10 14.8 10.4 18 9.8 20.8',
      circle(17.6, 12.6, round(4 - half)),
      `M17.6 ${round(16.6 - half)}V${bottom}H${tooth}` +
        (p.simple ? '' : `M17.6 17.8H${round(tooth - 0.8)}`),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'passkey', 'sign in without a password', 'passwordless login', 'log in with my fingerprint',
    'create a passkey', 'biometric login', 'fingerprint key', 'no more passwords', 'device login',
    'save a passkey', 'unlock with touch', 'security key', 'use a passkey instead',
    'forgot my password again', 'sign in with this device', 'fingerprint and key',
    'tired of remembering passwords', 'just use my thumb', 'key with a thumbprint', 'fido',
    'webauthn', 'phishing resistant login', 'set up a passkey', 'manage passkeys',
    'sign in with face id', 'no password needed',
  ],
  tr: [
    'geçiş anahtarı', 'şifresiz giriş', 'parolasız giriş', 'parmak iziyle giriş',
    'geçiş anahtarı oluştur', 'şifre yazmadan gir', 'biyometrik giriş', 'parmak izi anahtarı',
    'cihazla giriş', 'bu cihazla gir', 'güvenlik anahtarı', 'şifremi hep unutuyorum',
    'dokunarak giriş', 'anahtar kaydet', 'parola yerine parmak izi', 'şifresiz hesap',
    'şifre ezberlemekten bıktım', 'parola hatırlamak istemiyorum', 'parmağımı basıp gireyim',
    'parmak izli anahtar resmi', 'paskey', 'pas ki', 'face id ile gir',
    'yüzle ya da parmakla giriş', 'şifre çalınmasın', 'oltalamaya dayanıklı giriş',
    'usb güvenlik anahtarı', 'geçiş anahtarlarım', 'geçiş anahtarını sil', 'şifre yerine anahtar',
  ],
};
