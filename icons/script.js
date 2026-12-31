import { line, noRadius, path } from '#draw';

export const about = {
  name: { en: 'Script', tr: 'Betik' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['shell script', 'batch file', 'bash script', 'executable script'],
    tr: ['kabuk betiği', 'script', 'bash betiği', 'toplu iş dosyası'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2],
          [14.6, 2, 0.3],
          [20, 7.4, 0.3],
          [20, 22],
          [4, 22],
        ],
        p,
      ),
    ],
    // A page that holds commands: the prompt of `terminal`.
    details: [
      line(
        [
          [8, 10],
          [11, 13],
          [8, 16],
        ],
        noRadius(p),
      ),
      'M12.6 17H16',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'run a script', 'automation script', 'command file', 'file with commands', 'page with a prompt',
    'install script', 'build script', 'deploy script', 'cron job', 'startup script',
    'list of commands', 'write a script', 'macro', 'saved commands', 'script editor', 'sh file',
    'runnable code', 'python file', 'terminal commands', 'automate a task', 'run automatically',
    'small program', 'powershell', 'paper with angle bracket', 'executable file', 'scheduled task',
  ],
  tr: [
    'betik çalıştır', 'script yaz', 'script çalıştır', 'komut dosyası', 'komutların olduğu dosya',
    'otomasyon betiği', 'kurulum betiği', 'başlangıç betiği', 'zamanlanmış iş', 'kayıtlı komutlar',
    'komut listesi', 'makro', 'sh dosyası', 'içinde komut olan sayfa', 'betik yaz', 'bat dosyası',
    'siyah ekrana yazılan komutlar', 'terminalde çalışan dosya', 'kod çalıştıran dosya',
    'python dosyası', 'otomatik çalışan', 'tek tıkla çalıştır', 'küçük program',
    'kod parçası dosyası', 'komutları sırayla yapan', 'sunucuda çalıştır',
    'büyüktür işaretli sayfa', 'otomatikleştirmek', 'çalıştırılabilir dosya', 'powershell',
  ],
};
