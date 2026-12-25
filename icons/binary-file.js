import { noRadius, path } from '#draw';

export const about = {
  name: { en: 'Binary file', tr: 'İkili dosya' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['digit file', 'binary', 'machine code', 'compiled file', 'executable'],
    tr: ['ikilik dosya', 'makine kodu', 'derlenmiş dosya', 'çalıştırılabilir dosya'],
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
    // Flat line ends make a spike on the flag of the one, so there it is a filled shape.
    details: [
      'M8 11.9A1.75 1.75 0 0 1 11.5 11.9V15.5A1.75 1.75 0 0 1 8 15.5z',
      ...(p.roundCaps ? ['M14.1 11L15.6 10.1V17.3'] : []),
    ],
    dots: p.roundCaps
      ? null
      : [
          path(
            [
              [15.2, 9.4],
              [16.7, 9.4],
              [16.7, 18],
              [15, 18],
              [15, 11.7],
              [13.7, 12.3],
              [13.7, 10.4],
            ],
            noRadius(p),
          ),
        ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'zeros and ones', '0 and 1', 'page with 01', 'bin file', 'exe', 'raw data', 'raw bytes',
    'not a text file', 'cannot preview this file', 'computer language', 'byte file', 'build output',
    'firmware file', 'program file', 'digital data', 'hex viewer', 'ones and zeroes',
    'file opens as gibberish', 'page full of digits', 'unreadable file', 'dll', 'disk image',
    'matrix style numbers', 'compiled binary', 'bits and bytes', 'setup file', 'rom file',
    'only computers can read', 'game patch file',
  ],
  tr: [
    'sıfır ve bir', '01 yazan sayfa', 'sıfırlar ve birler', '0 ve 1', 'bin dosyası', 'exe',
    'ham veri', 'bilgisayar dili', 'metin olmayan dosya', 'önizlenemeyen dosya', 'program dosyası',
    'derleme çıktısı', 'yazılım güncelleme dosyası', 'bayt dosyası', 'ikili kod', 'sayısal veri',
    'binary dosya', 'dosya açılmıyor garip karakterler çıkıyor', 'içinde sadece rakam var',
    'okunmayan dosya', 'matrix gibi rakamlar', 'dll dosyası', 'kurulum dosyası indir', 'baynıri',
    'bilgisayarın anladığı dosya', 'ikili biçim', 'derlenmiş kod', 'rom dosyası',
    'imaj dosyası bin', 'bit ve bayt', 'not defterinde bozuk görünen', 'şifreli gibi duran belge',
    'oyun yaması',
  ],
};
