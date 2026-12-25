export const about = {
  name: { en: 'Puzzle', tr: 'Yapboz' },
  topic: 'Games and culture',
  sectors: ['baby', 'books', 'software'],
  words: {
    en: ['plugin', 'extension', 'piece', 'jigsaw', 'integration'],
    tr: ['eklenti', 'parça', 'bulmaca', 'zekâ oyunu', 'uyum'],
  },
  aliases: { sfSymbols: ['puzzlepiece'] },
};

export function draw() {
  return {
    body: [
      'M4 8H7.8A3 3 0 1 1 12.8 8H15A1.6 1.6 0 0 1 16.6 9.6V11.4A3 3 0 1 1 16.6 16.6V20.4A1.6 1.6 0 0 1 15 22H3.6A1.6 1.6 0 0 1 2 20.4V17.2A2.6 2.6 0 1 0 2 12.4V10A2 2 0 0 1 4 8z',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'piece is missing', 'pieces that fit', 'piece with a knob', 'add a feature',
    'connect other apps', 'browser extension', 'add ons', 'brain game', '1000 pieces',
    'puzzle game', 'solve it', 'works with', 'puzzle piece', 'jigsaw', 'extension', 'plugin',
    'add on', 'addon', 'solution', 'module', 'integration', 'missing piece', 'fit together',
    'brain teaser',
  ],
  tr: [
    'parçası eksik', 'birbirine geçen parçalar', 'çıkıntılı parça', 'programa özellik ekle',
    'siteme eklenti', 'başka programlarla bağla', 'birbirine uyuyor mu', 'uyumlu parça',
    'çocuğa zeka oyunu', 'tarayıcı eklentisi', 'çözmeye çalışmak', 'bin parça',
    'uygulama bağlantıları', 'puzzle', 'ek özellik', 'yapboz', 'yapboz parçası', 'eklenti',
    'uzantı', 'parça', 'bulmaca', 'çözüm', 'entegrasyon', 'eksik parça', 'parçaları birleştir',
    'zeka oyunu', 'eklenti kur', 'modül', 'uyum',
  ],
};
