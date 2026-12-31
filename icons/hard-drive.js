import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Hard drive', tr: 'Sabit disk' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'software'],
  words: {
    en: ['hard disk', 'hdd', 'disk'],
    tr: ['harddisk', 'hdd', 'disk', 'depolama'],
  },
};

export function draw(p) {
  return {
    // The open case: the platter, notched where the arm reaches in.
    body: [path(rect(2.6, 2, 18.8, 20), evenRadius(p, 2.4))],
    dots: [
      'M8.47 12.48L9.39 11.2L12.64 13.52L11.73 14.8A4.9 4.9 0 1 0 8.47 12.48zM14.2 10A1.5 1.5 0 1 1 11.2 10A1.5 1.5 0 1 1 14.2 10z',
      'M9.75 12.93L5.9 16.77A1.6 1.6 0 0 0 8.5 18.63L10.89 13.74z',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hard disk drive', 'disk space', 'storage space', 'local disk', 'computer storage',
    'internal drive', 'external drive', 'disk is full', 'how many gigabytes', 'spinning disk',
    'platter and arm', 'data storage', 'data recovery', 'disk health', 'save to disk',
    'one terabyte', 'computer parts', 'running out of space', 'computer component', 'c drive',
    'backup drive', 'ssd', 'free space left', 'where files are stored', 'computer memory box',
    'save files here',
  ],
  tr: [
    'hard disk', 'disk alanı', 'depolama alanı', 'yerel disk', 'bilgisayar hafızası', 'dahili disk',
    'harici disk', 'disk doldu', 'kaç gb', 'kaç tera', 'veri depolama', 'veri kurtarma',
    'disk sağlığı', 'diske kaydet', 'bilgisayar parçası', 'dönen disk', 'bilgisayarın kapasitesi',
    'yer kalmadı', 'boş alan', 'dosyaların durduğu yer', '1 terabayt', 'yedekleme diski',
    'ışıklı kutu disk', 'c sürücüsü', 'depolama alanı dolu', 'ssd', 'gigabayt', 'bellek alanı',
  ],
};
