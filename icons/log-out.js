import { line, round } from '#draw';

export const about = {
  name: { en: 'Log out', tr: 'Çıkış yap' },
  hint: { en: 'The session ends.', tr: 'Oturum kapanıyor.' },
  topic: 'Account and security',
  sectors: ['core'],
  words: { en: ['logout', 'sign out', 'exit'], tr: ['çıkış', 'güvenli çıkış', 'oturumu kapat'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const x = 3 + half;
  return {
    lines: [
      line(
        [
          [12.8, 2 + half],
          [x, 2 + half],
          [x, 22 - half],
          [12.8, 22 - half],
        ],
        p,
      ),
      `M9 12H${22 - half * 1.4}`,
      `M16.4 ${7.2}L${round(22 - half * 1.42)} 12L16.4 16.8`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'log out', 'logout', 'sign out', 'signout', 'exit', 'leave', 'end session', 'door with arrow',
    'sign off', 'log off', 'quit account', 'exit account', 'im done here',
    'using a shared computer', 'bye', 'get out', 'switch user', 'disconnect me', 'close my session',
    'sign out everywhere', 'way out', 'arrow leaving door', 'dont keep me signed in',
    'leave the app',
  ],
  tr: [
    'çıkış yap', 'çıkış', 'oturumu kapat', 'güvenli çıkış', 'hesaptan çık', 'çıkmak istiyorum',
    'kapıdan çıkan ok', 'oturumu sonlandır', 'ayrıl', 'sistemden çık',
    'başka hesaba geçmek için çık', 'hesabımdan çıkayım', 'çık', 'üyelikten çıkış yap',
    'başkasının bilgisayarındayım', 'hesabım açık kalmasın', 'işim bitti gidiyorum',
    'görüşmek üzere', 'kapat gitsin', 'uygulamadan çık', 'terk et', 'hesabı kapatıp çık',
    'kapı ve ok', 'elveda', 'cihazdan çıkış', 'tüm cihazlardan çık', 'bağlantımı kes', 'dışarı',
    'beni unut bu cihazda', 'farklı kullanıcıyla gir',
  ],
};
