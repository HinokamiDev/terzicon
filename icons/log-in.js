import { line, maxRadius, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Log in', tr: 'Giriş' },
  label: { en: 'Log in', tr: 'Giriş yap' },
  hint: { en: 'A session starts.', tr: 'Oturum açılıyor.' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['login', 'sign in', 'sign up', 'register'],
    tr: ['giriş yap', 'üye girişi', 'üye ol', 'kayıt ol', 'oturum aç'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    lines: [
      line(
        [
          [13.6, 2 + half],
          [22 - half, 2 + half],
          [22 - half, 22 - half],
          [13.6, 22 - half],
        ],
        maxRadius(p, 2.4),
      ),
      `M${p.roundCaps ? 2 + half : 2} 12H${round(15.4 - half * 1.42)}`,
      line(
        [
          [10, 6.8],
          [15.4 - half * 1.42, 12],
          [10, 17.2],
        ].map(([x, y]) => [round(x), y]),
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'log in', 'login', 'sign in', 'signin', 'enter', 'sign up', 'register', 'auth',
    'access account', 'join', 'member login', 'arrow into door', 'log on', 'let me in',
    'i already have an account', 'members enter here', 'welcome back', 'use my email',
    'username and password', 'go inside', 'customer login', 'create an account', 'session expired',
    'door with arrow', 'continue with email',
  ],
  tr: [
    'giriş', 'giriş yap', 'oturum aç', 'üye girişi', 'üye ol', 'kayıt ol',
    'hesabıma girmek istiyorum', 'içeri gir', 'kapıya giren ok', 'sisteme giriş', 'yeni üyelik',
    'bağlan', 'oturum başlat', 'üyeyim giriş yapacağım', 'eski siparişimi göremiyorum',
    'hesabım var ama açılmadı', 'üyeysen buradan', 'kapıdan gir', 'e postanla gir',
    'şifremle gireyim', 'üye değil misin', 'içeriye al beni', 'müşteri girişi', 'bayi girişi',
    'kullanıcı adı ve parola', 'hesap aç', 'tekrar gel', 'devam etmek için gir',
    'oturumum kapanmış', 'kapıya doğru ok',
  ],
};
