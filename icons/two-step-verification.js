import { circle, evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Two-step verification', tr: 'İki adımlı doğrulama' },
  topic: 'Account and security',
  sectors: ['finance', 'software'],
  words: {
    en: ['two-factor authentication', '2fa', 'one-time code', 'sms code', 'otp'],
    tr: [
      'iki faktörlü doğrulama',
      'iki aşamalı doğrulama',
      'sms kodu',
      'tek kullanımlık şifre',
      'onay kodu',
    ],
  },
};

/** The code that arrives on the phone, large enough to be read as a code. */
export function draw(p) {
  return {
    body: [path(rect(2, 2, 13.4, 20), p)],
    details: ['M7.4 18H10'],
    gap: [path(rect(5.4, 4.8, 20, 10.4), noRadius(p))],
    solid: [
      path(rect(7, 6.4, 15, 7.2), evenRadius(p, 2.2)) +
        [10.4, 14.5, 18.6].map((x) => circle(x, 10, 1.15)).join(''),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'two step verification', 'two factor authentication', '2fa', 'code sent to my phone',
    'sms code', 'enter the code', 'one time password', 'otp', 'verification code',
    'code did not arrive', 'resend code', 'confirm it is you', 'extra security on login',
    'second step', 'authenticator app', 'six digit code', 'login code', 'mfa',
    'bank texted me a code', 'login approval on phone', 'second factor', 'passcode by text',
    'backup codes', 'lost access to my authenticator', 'new phone cant get codes',
    'password plus code', 'enable 2fa', 'approve sign in', 'dual authentication',
  ],
  tr: [
    'iki adımlı doğrulama', 'iki faktörlü doğrulama', 'telefona gelen kod', 'sms kodu',
    'doğrulama kodu', 'onay kodu', 'kodu gir', 'kod gelmedi', 'kodu tekrar gönder',
    'tek kullanımlık şifre', 'sms ile giriş', 'altı haneli kod', 'giriş kodu', 'ikinci adım',
    'cep onayı', 'ekstra güvenlik', 'kimlik doğrulama uygulaması', 'hesabım çalınmasın diye kod',
    'bankanın attığı mesaj kodu', 'şifreden sonra istenen kod', 'telefonuma şifre geldi',
    'numaram değişti kod alamıyorum', 'authenticator', 'çift aşamalı giriş', 'ikili güvenlik',
    'kodun süresi doldu', 'telefondan girişi onayla', 'yedek kurtarma kodları', 'bu siz misiniz',
    'sms onayı',
  ],
};
