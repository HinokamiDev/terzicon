import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Debug', tr: 'Hata ayıklama' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['play bug', 'debugger', 'run and debug', 'start debugging'],
    tr: ['hata ayıklayıcı', 'hata ayıklamayı başlat', 'debug'],
  },
};

export function draw(p) {
  // The skeleton of `bug`, a little wider so that the play sign fits on its back.
  const c = capInset(p);
  const x = (n) => round(n - c * 0.7);
  return {
    body: ['M12 6.2C16 6.2 18.4 9 18.4 13.8S16 22 12 22S5.6 18.6 5.6 13.8S8 6.2 12 6.2z'],
    lines: [
      'M8.8 6.6C8.8 4.2 10 3 12 3S15.2 4.2 15.2 6.6',
      `M6.4 10.4L${round(24 - x(21.8))} 8M17.6 10.4L${x(21.8)} 8M5.6 14.6H${round(2 + c)}M18.4 14.6H${round(22 - c)}M6.6 18.6L${round(24 - x(21))} 21M17.4 18.6L${x(21)} 21`,
    ],
    dots: [
      path(
        [
          [9.6, 9.9],
          [16, 14.1],
          [9.6, 18.3],
        ],
        evenRadius(p, 0.7),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'debug', 'bug with a play button', 'step through code', 'breakpoint', 'find the bug',
    'debug mode', 'run with debugger', 'test run', 'inspect code', 'troubleshoot code',
    'developer tools', 'debug console', 'attach debugger', 'trace the problem', 'run and check',
    'bug hunting', 'why does my program crash', 'code isnt working',
    'insect beside a play triangle', 'step over', 'step into', 'watch variables', 'stack trace',
    'detective work for programmers', 'find what went wrong', 'diagnose the app',
    'launch with breakpoints', 'squash the bug',
  ],
  tr: [
    'hata ayıkla', 'böcek ve oynat', 'debug modu', 'kodu adım adım çalıştır', 'kesme noktası',
    'hatayı bul', 'kodu dene', 'çalıştır ve incele', 'geliştirici araçları', 'hata ayıklama modu',
    'sorunu izle', 'kodda hata ara', 'deneme çalıştırması', 'hata avı', 'kodu incele',
    'ayıklama konsolu', 'dibag', 'program neden çöküyor', 'kod çalışmıyor',
    'nerede hata var bulamadım', 'satır satır ilerlet', 'böceğin yanında üçgen', 'hatayı yakala',
    'yazılımcının dedektifliği', 'konsola yazdır', 'uygulamayı izleyerek çalıştır',
    'hata ayıklayarak başlat', 'saatlerdir hata arıyorum', 'değişkenlerin değerine bak',
    'test ederek çalıştır',
  ],
};
