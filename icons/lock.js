import { circle, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Lock', tr: 'Kilit' },
  label: { en: 'Password', tr: 'Şifre' },
  hint: { en: 'The content is locked or needs a password.', tr: 'İçerik kapalı ya da şifreli.' },
  topic: 'Account and security',
  sectors: ['core'],
  words: { en: ['password', 'change password', 'padlock'], tr: ['asma kilit'] },
  aliases: { sfSymbols: ['lock'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(4, 10, 16, 12), p)],
    lines: [
      line(
        [
          [7 + half, 10.4],
          [7 + half, 2 + half, { radius: 5 - half }],
          [17 - half, 2 + half, { radius: 5 - half }],
          [17 - half, 10.4],
        ],
        p,
      ),
    ],
    dots: [circle(12, 14.7, 1.7)],
    details: ['M12 14.7V18.6'],
  };
}

export const options = { maxWeight: 2.5, inkDots: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lock', 'padlock', 'locked', 'password', 'secure lock', 'private', 'forgot password',
    'change password', 'encrypted', 'members only', 'restricted', 'lock it', 'no access',
    'keep others out', 'why cant i open this', 'not allowed', 'sign up to see', 'child lock',
    'pin code', 'keep it secret', 'confidential', 'account blocked', 'bolt the door',
    'closed to public', 'reset my password', 'closed lock', 'secure', 'password protected',
  ],
  tr: [
    'kilit', 'asma kilit', 'şifre', 'parola', 'kilitli', 'şifremi unuttum', 'şifre değiştir',
    'gizli içerik', 'kapalı', 'şifreli', 'erişim yok', 'gizlilik', 'kilitle', 'üyelere özel',
    'kapalı asma kilit', 'başkası görmesin', 'bunu niye açamıyorum', 'üye olmadan göremezsin',
    'yetkim yok', 'kapıyı kitle', 'sürgü', 'parolamı değiştir', 'çocuk kilidi', 'bu bölüm kapalı',
    'pin kodu', 'mahrem', 'özel içerik', 'girilmez', 'hesabım bloke', 'bisiklet kilidi',
    'açılmıyor', 'kapalı kilit', 'erişime kapalı', 'gizli', 'açamıyorum', 'sadece üyeler',
    'kilitlenmiş', 'güvenli bağlantı', 'parola korumalı',
  ],
};
