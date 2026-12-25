import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Password', tr: 'Şifre' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['passcode', 'pin', 'forgot password', 'set password'],
    tr: ['parola', 'pin kodu', 'şifre belirle', 'şifremi unuttum', 'üç nokta'],
  },
  aliases: { sfSymbols: ['ellipsis.rectangle'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 6, 20, 12), evenRadius(p, 2.6))],
    dots: [7, 12, 17].map((x) => circle(x, 12, 1.45)),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'password field', 'enter password', 'change password', 'reset password', 'new password',
    'i forgot my password', 'cant log in', 'secret code', 'hidden characters', 'asterisks',
    'dots in a box', 'login credentials', 'secret word', 'strong password', 'confirm password',
    'wrong password', 'access code', 'only i know it', 'password protect', 'current password',
  ],
  tr: [
    'şifre', 'giriş şifresi', 'gizli kod', 'şifre gir', 'şifre değiştir', 'yeni şifre',
    'şifre sıfırla', 'şifremi değiştirmek istiyorum', 'şifremi hatırlamıyorum',
    'hesabıma giremiyorum', 'yıldızlı yazı', 'noktalı gizli alan', 'yan yana noktalar',
    'yazdığım görünmüyor', 'dört haneli kod', 'gizli sözcük', 'parolamı yenile',
    'güçlü şifre oluştur', 'şifre tekrar', 'şifre yanlış', 'giriş bilgileri',
    'sadece benim bildiğim', 'başkası giremesin', 'şifre koy', 'mevcut şifre',
    'parola sıfırlama bağlantısı',
  ],
};
