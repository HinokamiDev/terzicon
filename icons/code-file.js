import { line, noRadius, path } from '#draw';

export const about = {
  name: { en: 'Code file', tr: 'Kod dosyası' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['source file', 'script file', 'html file', 'program file'],
    tr: ['kaynak kodu dosyası', 'betik dosyası', 'html dosyası', 'yazılım dosyası'],
  },
};

export function draw(p) {
  const sharp = noRadius(p);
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
    details: [
      line(
        [
          [10, 9.8],
          [7.8, 13.2],
          [10, 16.6],
        ],
        sharp,
      ),
      line(
        [
          [14, 9.8],
          [16.2, 13.2],
          [14, 16.6],
        ],
        sharp,
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'file with code', 'page with angle brackets', 'script', 'javascript file', 'css file',
    'python file', 'json file', 'xml file', 'open the source', 'view source file', 'developer file',
    'snippet', 'gist', 'config file', 'programming file', 'brackets on a page', 'download the code',
    'attached code', 'file my developer sent', 'paper with less than sign',
    'page with code symbols', 'php file', 'typescript file', 'sql script', 'source document',
    'developer docs', 'theme file', 'plugin file', 'code document', 'view page source',
  ],
  tr: [
    'kod içeren dosya', 'açılı ayraçlı sayfa', 'betik', 'javascript dosyası', 'css dosyası',
    'python dosyası', 'json dosyası', 'xml dosyası', 'kaynağı görüntüle', 'kod parçası',
    'kod belgesi', 'ayar dosyası', 'programcının dosyası', 'kod örneği',
    'yazılımcıya gönderilecek dosya', 'kodu indir', 'ekteki kod', 'yazılımcının yolladığı dosya',
    'açamadığım yazılım dosyası', 'içinde kod yazan kağıt', 'üstünde küçüktür büyüktür olan sayfa',
    'küçüktür büyüktür işaretli belge', 'sayfa kaynağı', 'sörs kod', 'source kod', 'skript',
    'php dosyası', 'java dosyası', 'sql dosyası', 'kodları teslim al', 'tema dosyası',
    'programın kaynağı', 'yazılım teslimi',
  ],
};
