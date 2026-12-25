import { line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Terminal', tr: 'Terminal' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['command line', 'console', 'shell', 'prompt'],
    tr: ['komut satırı', 'konsol', 'komut yaz'],
  },
  aliases: { sfSymbols: ['apple.terminal', 'terminal'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3.4, 20, 17.2), p)],
    details: [
      line(
        [
          [6.6, 8.4],
          [10.2, 12],
          [6.6, 15.6],
        ],
        noRadius(p),
      ),
      'M12.6 15.6H17.2',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cli', 'command prompt', 'cmd', 'bash', 'run command', 'type commands',
    'black screen with text', 'hacker screen', 'code window', 'developer tools', 'blinking cursor',
    'install command', 'run script', 'ssh', 'angle bracket and underscore', 'for developers',
    'dev console', 'enter command', 'text based interface', 'execute',
  ],
  tr: [
    'siyah ekran', 'komut ekranı', 'komut penceresi', 'komut istemi', 'kod ekranı', 'kod yaz',
    'komut çalıştır', 'betik çalıştır', 'yazılımcı ekranı', 'geliştirici araçları', 'hacker ekranı',
    'ok ve alt çizgi', 'yanıp sönen imleç', 'yazarak yönet', 'komut gir', 'kurulum komutu',
    'sisteme komut ver', 'geliştiriciler için', 'yazılım kurulumu', 'uzaktan bağlan',
    'siyah ekrana yazılan yazılar', 'bilgisayara yazıyla emir ver', 'kabuk', 'script çalıştır',
  ],
};
