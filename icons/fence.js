import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Fence', tr: 'Çit' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['picket fence', 'garden fence', 'barrier', 'fencing'],
    tr: ['bahçe çiti', 'tahta çit', 'parmaklık', 'korkuluk'],
  },
};

export function draw(p) {
  const picket = (x) =>
    path(
      [
        [x, 5, 0.3],
        [x + 2.8, 2, 0.3],
        [x + 5.6, 5, 0.3],
        [x + 5.6, 22],
        [x, 22],
      ],
      evenRadius(p, 0.8),
    );
  return {
    body: [2, 9.2, 16.4].map(picket),
    lines: ['M7.6 9.6H9.2M14.8 9.6H16.4M7.6 16.6H9.2M14.8 16.6H16.4'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'boundary', 'yard', 'railing', 'enclosure', 'property line', 'perimeter', 'white picket fence',
    'wooden fence', 'backyard', 'keep the dog in', 'privacy fence', 'farm fence', 'front yard',
    'fence panels', 'neighbors fence', 'ring fence', 'keep kids off the road',
    'stop animals getting out', 'pointed wooden boards', 'keep strangers out', 'palisade', 'paling',
    'chain link', 'barbed wire', 'fence installation', 'livestock pen', 'gate and fence',
    'sheep jumping over it',
  ],
  tr: [
    'bariyer', 'sınır', 'tel örgü', 'mülk sınırı', 'etrafını çevir', 'güvenlik çiti',
    'bahçe duvarı', 'ahşap çit', 'beyaz çit', 'çit yaptırmak', 'köpek kaçmasın', 'arsa çevirme',
    'çiftlik çiti', 'bahçenin etrafı', 'komşuyla aramız', 'çit paneli', 'bahçe düzenleme',
    'çocuk yola çıkmasın', 'tavuklar bahçeden kaçıyor', 'bahçeye kimse girmesin',
    'evin önündeki tahtalar', 'sivri uçlu tahtalar', 'avlu', 'bahçe kapısı ve çit', 'çeper',
    'tel çit', 'jiletli tel', 'ferforje', 'panel çit fiyatları', 'şantiye etrafını kapatma', 'ağıl',
    'hayvanları içeride tutan', 'çevre güvenliği',
  ],
};
